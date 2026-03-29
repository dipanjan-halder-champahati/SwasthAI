import { motion } from "framer-motion";

export default function GlassCard({
  children,
  className = "",
  hover = true,
  gradient = false,
  glow = false,
  onClick,
  padding = "p-6",
}) {
  const baseClasses = `
    relative rounded-2xl border backdrop-blur-xl
    bg-white/72 dark:bg-[#0d222c]/80 border-white/60 dark:border-[#2e5561]/40
    shadow-xl shadow-slate-200/40 dark:shadow-black/25
    transition-all duration-300 ease-in-out
  `;

  const gradientClasses = gradient
    ? "before:absolute before:inset-0 before:rounded-2xl before:p-[1px] before:bg-gradient-to-r before:from-teal-500/20 before:via-sky-400/20 before:to-amber-300/20 before:-z-10"
    : "";
  const glowClasses = glow
    ? "shadow-[0_20px_45px_-24px_rgba(14,165,164,0.45)] dark:shadow-[0_20px_45px_-24px_rgba(56,189,248,0.32)]"
    : "";

  return (
    <motion.div
      className={`${baseClasses} ${gradientClasses} ${glowClasses} ${padding} ${className}`}
      whileHover={
        hover
          ? {
              y: -3,
              boxShadow: "0 24px 50px -22px rgba(14, 165, 164, 0.22)",
            }
          : {}
      }
      whileTap={onClick ? { scale: 0.98 } : {}}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
}
