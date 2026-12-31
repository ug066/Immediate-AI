"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { SITE_URL } from "@/lib/seo";

declare global {
  interface Window {
    intlTelInput?: any;
    IMMEDIATE_AI_CONFIG?: { leadApiEndpoint?: string };
  }
}

const ITI_CSS = "/vendor/intl-tel-input/css/intlTelInput.css";
const ITI_JS = "/vendor/intl-tel-input/js/intlTelInput.min.js";
const ITI_UTILS = "/vendor/intl-tel-input/js/utils.js";
const ENDPOINT = "https://meridianc-au.com/webactive-gb.php";
// The lead relay creates the account upstream and can take well over 15
// seconds on a valid submission, so the request is given 45 seconds before
// it is aborted.
const REQUEST_TIMEOUT_MS = 45000;
const PREFERRED = ["gb", "us", "ca", "au", "de", "fr", "es", "it"];

// Country pre-selection comes from the browser timezone only. No IP
// geolocation API is called, so no third party sees the visitor's IP.
const TZ_COUNTRY: Record<string, string> = {
  "Europe/London": "gb",
  "Europe/Dublin": "ie",
  "America/New_York": "us",
  "America/Chicago": "us",
  "America/Denver": "us",
  "America/Los_Angeles": "us",
  "America/Phoenix": "us",
  "America/Anchorage": "us",
  "Pacific/Honolulu": "us",
  "America/Toronto": "ca",
  "America/Vancouver": "ca",
  "America/Edmonton": "ca",
  "America/Winnipeg": "ca",
  "America/Halifax": "ca",
  "Australia/Sydney": "au",
  "Australia/Melbourne": "au",
  "Australia/Brisbane": "au",
  "Australia/Perth": "au",
  "Australia/Adelaide": "au",
  "Australia/Hobart": "au",
  "Australia/Darwin": "au",
  "Europe/Berlin": "de",
  "Europe/Paris": "fr",
  "Europe/Madrid": "es",
  "Europe/Rome": "it",
  "Europe/Amsterdam": "nl",
  "Europe/Brussels": "be",
  "Europe/Zurich": "ch",
  "Europe/Vienna": "at",
  "Europe/Stockholm": "se",
  "Europe/Oslo": "no",
  "Europe/Copenhagen": "dk",
  "Europe/Helsinki": "fi",
  "Europe/Warsaw": "pl",
  "Europe/Lisbon": "pt",
  "Europe/Athens": "gr",
  "Europe/Prague": "cz",
  "Europe/Budapest": "hu",
  "Europe/Bucharest": "ro",
  "Asia/Kolkata": "in",
  "Asia/Calcutta": "in",
  "Asia/Karachi": "pk",
  "Asia/Dhaka": "bd",
  "Asia/Dubai": "ae",
  "Asia/Riyadh": "sa",
  "Asia/Singapore": "sg",
  "Asia/Kuala_Lumpur": "my",
  "Asia/Jakarta": "id",
  "Asia/Manila": "ph",
  "Asia/Bangkok": "th",
  "Asia/Ho_Chi_Minh": "vn",
  "Asia/Shanghai": "cn",
  "Asia/Hong_Kong": "hk",
  "Asia/Taipei": "tw",
  "Asia/Seoul": "kr",
  "Asia/Tokyo": "jp",
  "Africa/Johannesburg": "za",
  "Africa/Lagos": "ng",
  "Africa/Nairobi": "ke",
  "Africa/Cairo": "eg",
  "Africa/Casablanca": "ma",
  "America/Sao_Paulo": "br",
  "America/Mexico_City": "mx",
  "America/Argentina/Buenos_Aires": "ar",
  "America/Bogota": "co",
  "America/Lima": "pe",
  "America/Santiago": "cl",
  "Pacific/Auckland": "nz",
};

function detectCountry() {
  try {
    const cached = localStorage.getItem("iai-country");
    if (cached) return cached;
  } catch {
    /* storage unavailable */
  }
  let timezone = "";
  try {
    timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
  } catch {
    /* timezone unavailable */
  }
  const country = TZ_COUNTRY[timezone] || "us";
  try {
    localStorage.setItem("iai-country", country);
  } catch {
    /* storage unavailable */
  }
  return country;
}

type Props = {
  panel?: boolean;
  dark?: boolean;
  formName?: string;
  submitLabel?: string;
};

export default function LeadForm({
  panel = false,
  dark = false,
  formName = "lead-form",
  submitLabel = "Create Free Account",
}: Props) {
  const router = useRouter();
  const phoneRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const itiRef = useRef<any>(null);
  const itiStartedRef = useRef(false);
  const cancelledRef = useRef(false);
  const ensureInitRef = useRef<() => void>(() => {});
  const inFlightRef = useRef(false);
  const mountedRef = useRef(true);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [agreed, setAgreed] = useState(true);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting">("idle");
  const [serverError, setServerError] = useState("");

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    cancelledRef.current = false;
    itiStartedRef.current = false;

    const loadScript = (src: string) =>
      new Promise<void>((resolve) => {
        if (document.querySelector(`script[src="${src}"]`)) return resolve();
        const s = document.createElement("script");
        s.src = src;
        s.async = true;
        s.onload = () => resolve();
        s.onerror = () => resolve();
        document.head.appendChild(s);
      });

    const removeBrokenItiAria = () => {
      const flag = document.querySelector<HTMLElement>(".iti__selected-flag");
      if (!flag) return;
      const active = flag.getAttribute("aria-activedescendant");
      if (active && !document.getElementById(active)) {
        flag.removeAttribute("aria-activedescendant");
      }
      const controls = flag.getAttribute("aria-controls");
      if (controls && !document.getElementById(controls)) {
        flag.removeAttribute("aria-controls");
        flag.removeAttribute("aria-owns");
      }
    };

    const initIti = async () => {
      if (itiStartedRef.current || !phoneRef.current || itiRef.current) return;
      itiStartedRef.current = true;
      if (!document.querySelector(`link[href="${ITI_CSS}"]`)) {
        const l = document.createElement("link");
        l.rel = "stylesheet";
        l.href = ITI_CSS;
        document.head.appendChild(l);
      }
      await loadScript(ITI_JS);
      if (
        cancelledRef.current ||
        !phoneRef.current ||
        !window.intlTelInput ||
        itiRef.current
      ) {
        return;
      }
      const country = detectCountry();
      itiRef.current = window.intlTelInput(phoneRef.current, {
        initialCountry: country,
        separateDialCode: true,
        preferredCountries: PREFERRED,
        utilsScript: ITI_UTILS,
      });
      removeBrokenItiAria();
    };

    ensureInitRef.current = initIti;

    // The phone library is loaded only when the form is close to the
    // viewport or the phone field gets focus, so it does not delay the first
    // paint of the page.
    let io: IntersectionObserver | undefined;
    if (formRef.current && "IntersectionObserver" in window) {
      io = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            initIti();
            io?.disconnect();
          }
        },
        { rootMargin: "300px 0px" }
      );
      io.observe(formRef.current);
    }

    return () => {
      cancelledRef.current = true;
      itiStartedRef.current = false;
      io?.disconnect();
      if (itiRef.current) {
        itiRef.current.destroy();
        itiRef.current = null;
      }
    };
  }, []);

  const clearError = (key: string) =>
    setErrors((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });

  const validate = () => {
    const e: Record<string, string> = {};
    if (!firstName.trim()) e.firstName = "Please enter your first name.";
    if (!lastName.trim()) e.lastName = "Please enter your last name.";
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      e.email = "Please enter a valid email address.";
    }
    const rawPhone = phone.trim();
    if (!rawPhone) {
      e.phone = "Please enter your phone number.";
    } else if (rawPhone.startsWith("0")) {
      e.phone =
        "Please remove the leading 0. The country dial code is already selected.";
    } else if (itiRef.current && itiRef.current.isValidNumber() === false) {
      e.phone = "Please enter a valid phone number.";
    } else if (
      !itiRef.current &&
      !/^\d{6,15}$/.test(rawPhone.replace(/[\s()+-]/g, ""))
    ) {
      e.phone = "Please enter a valid phone number.";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    if (inFlightRef.current) return;
    setServerError("");

    const form = ev.currentTarget;
    const honeypot = form.querySelector<HTMLInputElement>(
      'input[name="company"]'
    );
    if (honeypot && honeypot.value) return;
    if (!agreed) return;
    if (!validate()) return;

    inFlightRef.current = true;
    setStatus("submitting");

    const payload = {
      email: email.trim(),
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      phone: itiRef.current?.getNumber?.() || phone.trim(),
      offerName: "Immediate-AI-Site",
      offerWebsite: SITE_URL,
      custom1: SITE_URL,
      custom2: window.location.href,
      custom3: "a",
    };

    const controller = new AbortController();
    const timeout = window.setTimeout(
      () => controller.abort(),
      REQUEST_TIMEOUT_MS
    );

    try {
      const endpoint = window.IMMEDIATE_AI_CONFIG?.leadApiEndpoint || ENDPOINT;
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      const bodyText = await res.text();
      let data: any = null;
      try {
        data = JSON.parse(bodyText);
      } catch {
        data = null;
      }

      if (!data || typeof data !== "object" || Array.isArray(data)) {
        throw new Error("Invalid response body");
      }

      const responseStatus =
        typeof data.status === "string" ? data.status.toLowerCase() : "";

      if (responseStatus === "error") {
        const mapped: Record<string, string> = {};
        try {
          const raw = data?._debug?.affilix_raw;
          if (typeof raw === "string") {
            const list = JSON.parse(raw)?.errors || [];
            list.forEach((item: { code: number; message: string }) => {
              if (item.code === 10001 || item.code === 10006) {
                mapped.firstName = item.message;
              }
              if (item.code === 10002 || item.code === 10007) {
                mapped.lastName = item.message;
              }
              if (item.code === 10003 || item.code === 10008) {
                mapped.email = item.message;
              }
              if (item.code === 10005) mapped.phone = item.message;
            });
          }
        } catch {
          /* invalid debug payload */
        }
        const message = String(data.message || "")
          .replace(/\s*\(#[0-9a-z]+\)\s*$/i, "")
          .trim();
        const hasFields = Object.keys(mapped).length > 0;
        if (mountedRef.current) {
          if (hasFields) setErrors(mapped);
          setServerError(
            !hasFields && message
              ? message
              : "Server error. Please try again."
          );
          setStatus("idle");
        }
        return;
      }

      if (!res.ok) throw new Error(`Server returned ${res.status}`);

      if (mountedRef.current) router.push("/thank-you");
    } catch (err) {
      if (mountedRef.current) {
        const timedOut =
          err instanceof DOMException && err.name === "AbortError";
        setServerError(
          timedOut
            ? "The request timed out. Please try again."
            : "Something went wrong. Please try again or contact support."
        );
        setStatus("idle");
      }
    } finally {
      window.clearTimeout(timeout);
      inFlightRef.current = false;
    }
  };

  const inputBase = dark
    ? "w-full border-b bg-transparent py-3 text-base text-[#f1efe7] placeholder:text-[#8a8880]/70 transition-colors focus:outline-none"
    : "w-full border-b bg-transparent py-3 text-base text-paper placeholder:text-mist/40 transition-colors focus:outline-none";
  const inputBorder = dark
    ? "border-[#ffffff]/20 focus:border-[#ffb806]"
    : "border-white/15 focus:border-volt";
  const labelCls = dark
    ? "text-xs font-semibold uppercase tracking-[0.2em] text-[#b9b7ae]"
    : "text-xs font-semibold uppercase tracking-[0.2em] text-mist";
  const errCls = dark ? "text-[#ff6b5e]" : "text-coral";
  const checkboxLabelCls = dark
    ? "text-sm leading-relaxed text-[#b9b7ae]"
    : "text-sm leading-relaxed text-mist";

  return (
    <div
      className={`${dark ? "dark-form" : ""} ${
        panel
          ? dark
            ? "rounded-2xl border border-[#ffffff]/10 bg-[#0e1220] p-7 shadow-[0_24px_70px_-28px_rgba(0,0,0,0.6)] md:p-9"
            : "rounded-2xl border border-black/10 bg-white p-7 shadow-[0_24px_70px_-28px_rgba(20,21,26,0.28)] md:p-9"
          : ""
      }`}
    >
      <form ref={formRef} onSubmit={onSubmit} noValidate data-form={formName} className="space-y-6">
        <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="firstName" className={labelCls}>
            First Name <span className={errCls}>*</span>
          </label>
          <input
            id="firstName"
            name="firstName"
            type="text"
            required
            placeholder="John"
            autoComplete="given-name"
            value={firstName}
            aria-invalid={errors.firstName ? true : undefined}
            aria-describedby={errors.firstName ? "firstName-error" : undefined}
            onChange={(e) => {
              setFirstName(e.target.value);
              clearError("firstName");
            }}
            className={`mt-3 ${inputBase} ${
              errors.firstName ? "border-coral" : inputBorder
            }`}
          />
          {errors.firstName && (
            <p id="firstName-error" role="alert" className={`mt-2 text-sm ${errCls}`}>
              {errors.firstName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="lastName" className={labelCls}>
            Last Name <span className={errCls}>*</span>
          </label>
          <input
            id="lastName"
            name="lastName"
            type="text"
            required
            placeholder="Doe"
            autoComplete="family-name"
            value={lastName}
            aria-invalid={errors.lastName ? true : undefined}
            aria-describedby={errors.lastName ? "lastName-error" : undefined}
            onChange={(e) => {
              setLastName(e.target.value);
              clearError("lastName");
            }}
            className={`mt-3 ${inputBase} ${
              errors.lastName ? "border-coral" : inputBorder
            }`}
          />
          {errors.lastName && (
            <p id="lastName-error" role="alert" className={`mt-2 text-sm ${errCls}`}>
              {errors.lastName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className={labelCls}>
            Email Address <span className={errCls}>*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="you@example.com"
            autoComplete="email"
            value={email}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "email-error" : undefined}
            onChange={(e) => {
              setEmail(e.target.value);
              clearError("email");
            }}
            className={`mt-3 ${inputBase} ${
              errors.email ? "border-coral" : inputBorder
            }`}
          />
          {errors.email && (
            <p id="email-error" role="alert" className={`mt-2 text-sm ${errCls}`}>
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className={labelCls}>
            Phone Number <span className={errCls}>*</span>
          </label>
          <div className="iti-dark mt-3">
            <input
              ref={phoneRef}
              id="phone"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              value={phone}
              onFocus={() => ensureInitRef.current()}
              onPointerDown={() => ensureInitRef.current()}
              aria-invalid={errors.phone ? true : undefined}
              aria-describedby={errors.phone ? "phone-error" : undefined}
              onChange={(e) => {
                setPhone(e.target.value);
                clearError("phone");
              }}
              className={`${inputBase} ${
                errors.phone ? "border-coral" : inputBorder
              }`}
            />
          </div>
          {errors.phone && (
            <p id="phone-error" role="alert" className={`mt-2 text-sm ${errCls}`}>
              {errors.phone}
            </p>
          )}
        </div>

        </div>

        <input
          id="company"
          type="text"
          name="company"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="absolute -left-[9999px] h-px w-px overflow-hidden opacity-0"
        />

        <div>
          <div className="flex items-start gap-3">
            <input
              id="agree"
              name="agree"
              type="checkbox"
              required
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-1 h-4 w-4 shrink-0 accent-volt"
            />
            <label
              htmlFor="agree"
              className={checkboxLabelCls}
            >
              By creating an account you agree to our{" "}
              <Link
                href="/terms-and-conditions"
                className={`font-semibold underline ${
                  dark ? "text-[#ffb806]" : "text-volt"
                }`}
              >
                Terms And Conditions
              </Link>
              . Trading carries risk. See our{" "}
              <Link
                href="/risk-disclaimer"
                className={`font-semibold underline ${
                  dark ? "text-[#ffb806]" : "text-volt"
                }`}
              >
                Risk Disclaimer
              </Link>{" "}
              before you start.
            </label>
          </div>
        </div>

        <button
          type="submit"
          disabled={status === "submitting" || !agreed}
          aria-busy={status === "submitting"}
          className="btn btn-volt w-full"
        >
          {status === "submitting" ? "Submitting..." : submitLabel}
          {status !== "submitting" && (
            <span className="arr" aria-hidden="true">→</span>
          )}
        </button>

        {serverError && (
          <p className={`text-sm ${errCls}`} role="alert">
            {serverError}
          </p>
        )}
      </form>
    </div>
  );
}
