import { useLanguage } from "../../context/LanguageContext";
import BrandMark from "./BrandMark";

const sizeStyles = {
  sm: {
    gap: "gap-2.5",
    mark: "sm",
    tagline: "text-[0.58rem] tracking-[0.24em]",
    name: "text-base",
  },
  md: {
    gap: "gap-3",
    mark: "md",
    tagline: "text-[0.66rem] tracking-[0.24em]",
    name: "text-lg",
  },
  lg: {
    gap: "gap-4",
    mark: "xl",
    tagline: "text-[0.74rem] tracking-[0.28em]",
    name: "text-3xl sm:text-4xl",
  },
};

const toneStyles = {
  default: {
    tagline: "text-[var(--text-tertiary)]",
    name: "text-[var(--text-primary)]",
  },
  inverse: {
    tagline: "text-white/72",
    name: "text-white",
  },
};

export default function BrandLockup({
  size = "md",
  tone = "default",
  showTagline = true,
  appName,
  tagline,
  className = "",
  nameClassName = "",
  taglineClassName = "",
}) {
  const { t } = useLanguage();
  const styles = sizeStyles[size] || sizeStyles.md;
  const colors = toneStyles[tone] || toneStyles.default;
  const resolvedAppName = appName || t("app_name");
  const resolvedTagline = tagline || t("tagline");

  return (
    <div className={`flex min-w-0 items-center ${styles.gap} ${className}`.trim()}>
      <BrandMark size={styles.mark} className="shrink-0" />

      <div className="min-w-0">
        {showTagline ? (
          <p
            className={`truncate font-semibold uppercase ${styles.tagline} ${colors.tagline} ${
              size === "sm" ? "hidden sm:block" : ""
            } ${taglineClassName}`.trim()}
          >
            {resolvedTagline}
          </p>
        ) : null}

        <span
          className={`block truncate font-bold tracking-tight ${styles.name} ${colors.name} ${nameClassName}`.trim()}
        >
          {resolvedAppName}
        </span>
      </div>
    </div>
  );
}
