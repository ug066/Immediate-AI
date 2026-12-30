type Props = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
};

/**
 * Server-rendered wrapper for scroll reveal content. The animation itself is
 * attached by the single client-side RevealInit component, so pages do not
 * ship a client component for every revealed block. Content renders visible
 * in the HTML and stays visible if JavaScript is unavailable.
 */
export default function Reveal({ children, className = "", delay = 0 }: Props) {
  return (
    <div
      className={`reveal ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
