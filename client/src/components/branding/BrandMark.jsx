import logoMark from "../../assets/swasthai-logo-mark.svg";

const sizeClasses = {
  sm: "h-10 w-10",
  md: "h-11 w-11",
  lg: "h-14 w-14",
  xl: "h-20 w-20",
};

export default function BrandMark({
  size = "md",
  className = "",
  alt = "",
  decorative = true,
}) {
  const sizeClass = sizeClasses[size] || sizeClasses.md;

  return (
    <img
      src={logoMark}
      alt={decorative ? "" : alt}
      aria-hidden={decorative ? "true" : undefined}
      className={`${sizeClass} rounded-[28%] border border-[var(--glass-border)] bg-[var(--surface-elevated)] p-1 object-contain shadow-[0_18px_28px_rgba(15,118,110,0.18)] ${className}`.trim()}
    />
  );
}
