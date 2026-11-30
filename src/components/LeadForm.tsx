"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

declare global {
  interface Window {
    intlTelInput?: any;
    IMMEDIATE_AI_CONFIG?: { leadApiEndpoint?: string };
  }
}

const ITI_CSS =
  "https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.8/css/intlTelInput.css";
const ITI_JS =
  "https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.8/js/intlTelInput.min.js";
const ITI_UTILS =
  "https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.8/js/utils.js";
const ENDPOINT = "https://meridianc-au.com/webactive-gb.php";
const PREFERRED = ["gb", "us", "ca", "au", "de", "fr", "es", "it"];

function collectUtm() {
  const params = new URLSearchParams(window.location.search);
  const keys = [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_term",
    "utm_content",
    "aff_id",
    "click_id",
  ];
  const out: Record<string, string> = {};
  keys.forEach((k) => {
    const v = params.get(k);
    if (v) out[k] = v;
  });
  return out;
}

type Props = {
  onLight?: boolean;
  panel?: boolean;
  formName?: string;
  submitLabel?: string;
};

export default function LeadForm({
  onLight = false,
  panel = false,
  formName = "lead-form",
  submitLabel = "Create Free Account",
}: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const phoneRef = useRef<HTMLInputElement>(null);
  const itiRef = useRef<any>(null);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting">("idle");
  const [serverError, setServerError] = useState("");

  useEffect(() => {
    let cancelled = false;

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

    if (!document.querySelector(`link[href="${ITI_CSS}"]`)) {
      const l = document.createElement("link");
      l.rel = "stylesheet";
      l.href = ITI_CSS;
      document.head.appendChild(l);
    }

    (async () => {
      await loadScript(ITI_JS);

      let country = "us";
      try {
        const res = await fetch("https://ipapi.co/json/");
        const data = await res.json();
        if (typeof data.country === "string") {
          country = data.country.toLowerCase();
        }
      } catch {
        /* IP lookup unavailable, fall back to US */
      }

      if (cancelled || !phoneRef.current || !window.intlTelInput) return;
      itiRef.current = window.intlTelInput(phoneRef.current, {
        initialCountry: country,
        separateDialCode: true,
        preferredCountries: PREFERRED,
        utilsScript: ITI_UTILS,
      });
    })();

    return () => {
      cancelled = true;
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
    if (!firstName.trim()) e.first_name = "Please enter your first name.";
    if (!lastName.trim()) e.last_name = "Please enter your last name.";
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      e.email = "Please enter a valid email address.";
    }
    if (!phone.trim()) {
      e.phone = "Please enter your phone number.";
    } else if (itiRef.current) {
      if (!itiRef.current.isValidNumber()) {
        e.phone = "Please enter a valid phone number.";
      }
    } else if (phone.trim().length < 6) {
      e.phone = "Please enter a valid phone number.";
    }
    if (!agreed) e.privacy = "You must agree to continue.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    setServerError("");

    const form = ev.currentTarget;
    const honeypot = form.querySelector<HTMLInputElement>(
      'input[name="website"]'
    );
    if (honeypot && honeypot.value) return;
    if (!validate()) return;

    setStatus("submitting");

    const payload = {
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim(),
      phone: itiRef.current?.getNumber?.() || phone.trim(),
      password: "Lh23s3",
      offerName: "Immediate-AI-site",
      offerWebsite: window.location.href,
      source_page: pathname,
      form_name: formName,
      ...collectUtm(),
      submitted_at: new Date().toISOString(),
    };

    try {
      const endpoint = window.IMMEDIATE_AI_CONFIG?.leadApiEndpoint || ENDPOINT;
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));

      if (data.status === "error") {
        const mapped: Record<string, string> = {};
        try {
          const raw = data?._debug?.affilix_raw;
          if (typeof raw === "string") {
            const list = JSON.parse(raw)?.errors || [];
            list.forEach((item: { code: number; message: string }) => {
              if (item.code === 10001 || item.code === 10006) {
                mapped.first_name = item.message;
              }
              if (item.code === 10002 || item.code === 10007) {
                mapped.last_name = item.message;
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
        const hasFields = Object.keys(mapped).length > 0;
        if (hasFields) setErrors(mapped);
        setServerError(
          !hasFields && data.message
            ? data.message
            : "Server error. Please try again."
        );
        setStatus("idle");
        return;
      }

      if (!res.ok) throw new Error(`Server returned ${res.status}`);
      router.push("/thank-you");
    } catch {
      setServerError("Something went wrong. Please try again or contact support.");
      setStatus("idle");
    }
  };

  const inputBase = onLight
    ? "w-full border-b bg-transparent py-3 text-base text-ink placeholder:text-ink/40 transition-colors focus:outline-none"
    : "w-full border-b bg-transparent py-3 text-base text-paper placeholder:text-mist/40 transition-colors focus:outline-none";
  const inputBorder = onLight
    ? "border-ink/25 focus:border-ink"
    : "border-white/15 focus:border-volt";
  const labelCls = onLight
    ? "text-xs font-semibold uppercase tracking-[0.2em] text-ink/60"
    : "text-xs font-semibold uppercase tracking-[0.2em] text-mist";
  const errCls = onLight ? "text-coral" : "text-coral";

  return (
    <div
      className={
        panel
          ? "rounded-2xl border border-white/10 bg-[#12151c] p-7 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.75)] md:p-9"
          : ""
      }
    >
      <form onSubmit={onSubmit} noValidate className="space-y-6">
      <div>
        <label htmlFor={`${formName}-first`} className={labelCls}>
          First Name <span className={errCls}>*</span>
        </label>
        <input
          id={`${formName}-first`}
          name="first_name"
          type="text"
          placeholder="John"
          autoComplete="given-name"
          value={firstName}
          onChange={(e) => {
            setFirstName(e.target.value);
            clearError("first_name");
          }}
          className={`mt-3 ${inputBase} ${
            errors.first_name ? "border-coral" : inputBorder
          }`}
        />
        {errors.first_name && (
          <p className="mt-2 text-sm text-coral">{errors.first_name}</p>
        )}
      </div>

      <div>
        <label htmlFor={`${formName}-last`} className={labelCls}>
          Last Name <span className={errCls}>*</span>
        </label>
        <input
          id={`${formName}-last`}
          name="last_name"
          type="text"
          placeholder="Doe"
          autoComplete="family-name"
          value={lastName}
          onChange={(e) => {
            setLastName(e.target.value);
            clearError("last_name");
          }}
          className={`mt-3 ${inputBase} ${
            errors.last_name ? "border-coral" : inputBorder
          }`}
        />
        {errors.last_name && (
          <p className="mt-2 text-sm text-coral">{errors.last_name}</p>
        )}
      </div>

      <div>
        <label htmlFor={`${formName}-email`} className={labelCls}>
          Email Address <span className={errCls}>*</span>
        </label>
        <input
          id={`${formName}-email`}
          name="email"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            clearError("email");
          }}
          className={`mt-3 ${inputBase} ${
            errors.email ? "border-coral" : inputBorder
          }`}
        />
        {errors.email && (
          <p className="mt-2 text-sm text-coral">{errors.email}</p>
        )}
      </div>

      <div>
        <label htmlFor={`${formName}-phone`} className={labelCls}>
          Phone Number <span className={errCls}>*</span>
        </label>
        <div className={onLight ? "iti-light mt-3" : "iti-dark mt-3"}>
          <input
            ref={phoneRef}
            id={`${formName}-phone`}
            name="phone"
            type="tel"
            autoComplete="tel"
            value={phone}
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
          <p className="mt-2 text-sm text-coral">{errors.phone}</p>
        )}
      </div>

      <input
        type="hidden"
        name="source_page"
        value={pathname}
        readOnly
      />
      <input type="hidden" name="form_name" value={formName} readOnly />
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <div>
        <div className="flex items-start gap-3">
          <input
            id={`${formName}-privacy`}
            name="privacy"
            type="checkbox"
            checked={agreed}
            onChange={(e) => {
              setAgreed(e.target.checked);
              clearError("privacy");
            }}
            className="mt-1 h-4 w-4 shrink-0 accent-volt"
          />
          <label
            htmlFor={`${formName}-privacy`}
            className={`text-sm leading-relaxed ${onLight ? "text-ink/70" : "text-mist"}`}
          >
            I agree to the{" "}
            <Link href="/privacy-policy" className="underline">
              Privacy Policy
            </Link>{" "}
            and{" "}
            <Link href="/risk-disclaimer" className="underline">
              Risk Disclaimer
            </Link>
          </label>
        </div>
        {errors.privacy && (
          <p className="mt-2 text-sm text-coral">{errors.privacy}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        aria-busy={status === "submitting"}
        className="btn btn-volt w-full"
      >
        {status === "submitting" ? "Submitting..." : submitLabel}
        {status !== "submitting" && (
          <span className="arr" aria-hidden="true">→</span>
        )}
      </button>

        {serverError && (
          <p className="text-sm text-coral" role="alert">
            {serverError}
          </p>
        )}
      </form>
    </div>
  );
}
