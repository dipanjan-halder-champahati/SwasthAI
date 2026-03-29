export const clerkAppearance = {
  unsafe_disableDevelopmentModeWarnings: true,
  layout: {
    socialButtonsPlacement: "bottom",
    socialButtonsVariant: "blockButton",
  },
  variables: {
    colorPrimary: "#0f766e",
    colorBackground: "transparent",
    colorText: "#14323b",
    colorTextSecondary: "#5b7280",
    colorInputBackground: "var(--input-bg)",
    colorInputText: "var(--text-primary)",
    borderRadius: "1rem",
  },
  elements: {
    rootBox: "w-full",
    cardBox: "w-full shadow-none",
    card: "w-full border-0 bg-transparent p-0 shadow-none",
    logoBox: "hidden",
    logoImage: "hidden",
    headerTitle: "hidden",
    headerSubtitle: "hidden",
    socialButtonsBlockButton:
      "flex min-h-[3.5rem] items-center justify-center rounded-2xl border border-[var(--border-color)] bg-[var(--surface-elevated)] px-4 text-sm font-semibold text-[var(--text-primary)] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--surface-solid)] hover:shadow-md",
    socialButtonsBlockButtonText:
      "text-sm font-semibold text-[var(--text-primary)]",
    socialButtonsProviderIcon: "h-5 w-5",
    dividerLine: "bg-[var(--border-color)]",
    dividerText:
      "text-xs font-semibold uppercase tracking-[0.22em] text-[var(--text-tertiary)]",
    formFieldLabel:
      "mb-2 block text-sm font-semibold text-[var(--text-primary)]",
    formFieldInput:
      "w-full rounded-2xl border border-[var(--border-color)] bg-[var(--input-bg)] px-4 py-3.5 text-[var(--text-primary)] shadow-sm transition-all duration-300 placeholder:text-[var(--text-tertiary)] focus:border-teal-400/45 focus:outline-none focus:ring-4 focus:ring-teal-500/10",
    formFieldInputShowPasswordButton:
      "text-[var(--text-tertiary)] transition-colors hover:text-[var(--brand-strong)]",
    formButtonPrimary:
      "mt-2 inline-flex min-h-[3.5rem] w-full items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#0f766e_0%,#14b8a6_58%,#38bdf8_100%)] px-6 text-base font-semibold text-white shadow-[0_22px_40px_-22px_rgba(14,165,164,0.52)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_24px_44px_-24px_rgba(14,165,164,0.58)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/30",
    footerAction: "mt-6 text-center text-sm text-[var(--text-secondary)]",
    footerActionText: "text-[var(--text-secondary)]",
    footerActionLink:
      "font-semibold text-teal-700 transition-colors hover:text-teal-800 dark:text-teal-300 dark:hover:text-teal-200",
    footerPages: "hidden",
    footerPagesLink: "hidden",
    formFieldErrorText: "mt-2 text-sm font-medium text-red-600",
    alert:
      "rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-500/25 dark:bg-red-500/10 dark:text-red-100",
    identityPreviewEditButton:
      "font-semibold text-teal-700 transition-colors hover:text-teal-800 dark:text-teal-300 dark:hover:text-teal-200",
    formResendCodeLink:
      "font-semibold text-teal-700 transition-colors hover:text-teal-800 dark:text-teal-300 dark:hover:text-teal-200",
    otpCodeFieldInput:
      "h-14 w-12 rounded-2xl border border-[var(--border-color)] bg-[var(--input-bg)] text-[var(--text-primary)] shadow-sm focus:border-teal-400/45 focus:outline-none focus:ring-4 focus:ring-teal-500/10",
    alternativeMethodsBlockButton:
      "flex min-h-[3.25rem] items-center justify-center rounded-2xl border border-[var(--border-color)] bg-[var(--surface-elevated)] px-4 text-sm font-semibold text-[var(--text-primary)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--surface-solid)]",
  },
};
