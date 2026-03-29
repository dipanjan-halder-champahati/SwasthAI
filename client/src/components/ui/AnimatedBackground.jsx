import { motion } from "framer-motion";

export default function AnimatedBackground({ variant = "default" }) {
  const blobs = [
    {
      color: "bg-emerald-300/24 dark:bg-emerald-400/14",
      size: "w-[30rem] h-[30rem]",
      position: { top: "-14%", right: "-10%" },
      delay: 0,
    },
    {
      color: "bg-sky-300/24 dark:bg-sky-500/14",
      size: "w-[26rem] h-[26rem]",
      position: { bottom: "8%", left: "-6%" },
      delay: 1.5,
    },
    {
      color: "bg-amber-200/22 dark:bg-amber-400/10",
      size: "w-[18rem] h-[18rem]",
      position: { top: "46%", right: "12%" },
      delay: 3,
    },
  ];

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-gradient-to-br from-[#f6fbff] via-white to-[#eef7f4] dark:from-[#06161b] dark:via-[#0d2228] dark:to-[#14333a]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.18),transparent_32%),radial-gradient(circle_at_82%_14%,rgba(45,212,191,0.16),transparent_28%),radial-gradient(circle_at_20%_84%,rgba(245,158,11,0.08),transparent_22%)] dark:bg-[radial-gradient(circle_at_top_left,rgba(45,212,191,0.12),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(56,189,248,0.11),transparent_28%),radial-gradient(circle_at_72%_28%,rgba(245,158,11,0.08),transparent_22%)]" />
      <div className="absolute inset-0 opacity-70 dark:opacity-35 [mask-image:radial-gradient(circle_at_center,black,transparent_82%)] bg-[linear-gradient(90deg,transparent_0,transparent_46%,rgba(20,184,166,0.05)_50%,transparent_54%,transparent_100%),linear-gradient(transparent_0,transparent_46%,rgba(56,189,248,0.05)_50%,transparent_54%,transparent_100%)] bg-[size:140px_140px]" />

      <motion.div
        className="absolute inset-[-18%] opacity-60 blur-3xl dark:opacity-45"
        style={{
          background:
            "conic-gradient(from 140deg at 50% 50%, rgba(20, 184, 166, 0.14), rgba(56, 189, 248, 0.12), rgba(245, 158, 11, 0.08), rgba(20, 184, 166, 0.14))",
        }}
        animate={{
          rotate: [0, 12, -8, 0],
          scale: [1, 1.04, 0.98, 1],
          x: ["0%", "2%", "-2%", "0%"],
          y: ["0%", "-1%", "2%", "0%"],
        }}
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {blobs.map((blob, i) => (
        <motion.div
          key={i}
          className={`absolute ${blob.size} ${blob.color} rounded-full blur-3xl`}
          style={blob.position}
          animate={{
            x: [0, 24, -16, 0],
            y: [0, -34, 16, 0],
            scale: [1, 1.05, 0.96, 1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            delay: blob.delay,
            ease: "easeInOut",
          }}
        />
      ))}

      {[0, 1].map((beam) => (
        <motion.div
          key={beam}
          className={`absolute h-px ${
            beam === 0 ? "left-[-10%] top-[20%] w-[62%]" : "right-[-8%] top-[68%] w-[48%]"
          } bg-gradient-to-r from-transparent via-white/55 to-transparent dark:via-white/14`}
          animate={{
            x: beam === 0 ? [0, 90, 0] : [0, -70, 0],
            opacity: [0.1, 0.32, 0.1],
          }}
          transition={{
            duration: beam === 0 ? 14 : 16,
            repeat: Infinity,
            ease: "easeInOut",
            delay: beam * 1.2,
          }}
        />
      ))}

      {variant === "grid" && (
        <div
          className="absolute inset-0 opacity-35 dark:opacity-18"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(20, 184, 166, 0.12) 1px, transparent 0)",
            backgroundSize: "34px 34px",
          }}
        />
      )}
    </div>
  );
}
