import { motion } from "framer-motion";

export default function GradientButton({
  children,
  onClick,
  variant = "primary",
  size = "default",
  loading = false,
  disabled = false,
  className = "",
  icon: Icon,
  type = "button",
}) {
  const variants = {
    primary:
      "bg-gradient-to-r from-teal-700 via-teal-500 to-sky-500 text-white shadow-teal-600/30",
    accent:
      "bg-gradient-to-r from-amber-500 via-orange-400 to-orange-500 text-amber-950 border border-amber-200/50 shadow-orange-500/25",
    secondary:
      "bg-white/90 dark:bg-[#12313d] border-2 border-slate-200/80 dark:border-[#2e5561] text-slate-700 dark:text-slate-100 shadow-slate-200/50 dark:shadow-black/20",
    outline:
      "bg-white/50 dark:bg-[#0d222c]/70 backdrop-blur-sm border-2 border-teal-600 text-teal-700 dark:text-teal-300 shadow-teal-600/20",
    danger:
      "bg-gradient-to-r from-red-500 to-red-600 text-white shadow-red-500/30",
  };

  const sizes = {
    sm: "h-10 px-4 text-sm rounded-xl",
    default: "h-14 px-6 text-base rounded-2xl",
    lg: "h-16 px-8 text-lg rounded-2xl",
  };

  const hoverEffects = {
    primary: {
      scale: 1.012,
      y: -2,
      boxShadow: "0 20px 36px -14px rgba(14, 165, 164, 0.36)",
    },
    accent: {
      scale: 1.012,
      y: -2,
      boxShadow: "0 20px 38px -16px rgba(249, 115, 22, 0.34)",
    },
    secondary: { scale: 1.01, y: -2 },
    outline: {
      scale: 1.01,
      y: -2,
      backgroundColor: "rgba(14, 165, 164, 0.08)",
    },
    danger: {
      scale: 1.01,
      y: -2,
      boxShadow: "0 20px 40px -14px rgba(239, 68, 68, 0.34)",
    },
  };

  const spinnerStyles = {
    primary: {
      borderColor: "rgba(255, 255, 255, 0.32)",
      borderTopColor: "#ffffff",
    },
    accent: {
      borderColor: "rgba(66, 32, 6, 0.16)",
      borderTopColor: "#422006",
    },
    secondary: {
      borderColor: "rgba(51, 65, 85, 0.16)",
      borderTopColor: "#334155",
    },
    outline: {
      borderColor: "rgba(15, 118, 110, 0.16)",
      borderTopColor: "#0f766e",
    },
    danger: {
      borderColor: "rgba(255, 255, 255, 0.32)",
      borderTopColor: "#ffffff",
    },
  };

  return (
    <motion.button
      type={type}
      className={`
        relative overflow-hidden font-semibold
        flex items-center justify-center gap-3
        shadow-lg transition-all duration-300 ease-in-out
        disabled:opacity-50 disabled:cursor-not-allowed
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/30
        focus-visible:ring-offset-2 focus-visible:ring-offset-white
        dark:focus-visible:ring-teal-400/30 dark:focus-visible:ring-offset-[#0d2228]
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
      style={variant === "primary" ? { backgroundSize: "200% auto" } : {}}
      whileHover={!disabled ? hoverEffects[variant] : {}}
      whileTap={!disabled ? { scale: 0.98 } : {}}
      onClick={onClick}
      disabled={disabled || loading}
    >
      {/* Keep the primary button polished without feeling overly animated */}
      {variant === "primary" && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/18 to-transparent"
          initial={{ x: "-100%" }}
          animate={{ x: "180%" }}
          transition={{
            duration: 1.6,
            repeat: Infinity,
            repeatDelay: 6,
            ease: "easeInOut",
          }}
        />
      )}

      {loading ? (
        <div
          className="h-5 w-5 rounded-full border-2 animate-spin"
          style={spinnerStyles[variant]}
        />
      ) : (
        <>
          {Icon && <Icon size={20} />}
          <span className="relative z-10">{children}</span>
        </>
      )}
    </motion.button>
  );
}
