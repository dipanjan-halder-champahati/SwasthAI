import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FileText,
  Stethoscope,
  Bell,
  ArrowRight,
  Globe,
  Heart,
  Shield,
  Mic,
  Languages,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { AnimatedBackground } from "../components/ui";

export default function HomePage() {
  const navigate = useNavigate();
  const { t, setLanguage, currentLanguage } = useLanguage();

  const features = [
    {
      icon: FileText,
      title: t("scan_prescription"),
      description: "Upload prescription photo and get easy explanations",
      color: "from-teal-700 to-teal-500",
    },
    {
      icon: Stethoscope,
      title: t("check_symptoms"),
      description: "Describe symptoms and get health information",
      color: "from-sky-600 to-sky-400",
    },
    {
      icon: Bell,
      title: t("view_reminders"),
      description: "Never miss your medicine with smart reminders",
      color: "from-amber-500 to-orange-400",
    },
    {
      icon: Heart,
      title: t("health_memory"),
      description: "Your health history in one place",
      color: "from-cyan-600 to-teal-500",
    },
  ];

  const highlights = [
    { icon: Mic, text: "Voice Support" },
    { icon: Languages, text: "Hindi and Bengali" },
    { icon: Shield, text: "Privacy First" },
  ];

  return (
    <div className="min-h-screen relative overflow-hidden">
      <AnimatedBackground variant="grid" />

      <div className="relative z-10 p-4 flex justify-end">
        <div className="flex items-center gap-1 bg-white/78 dark:bg-[#0d222c]/84 rounded-full px-2 py-1.5 border border-white/55 dark:border-[#2e5561]/35 shadow-sm backdrop-blur-xl">
          <Globe size={16} className="text-[var(--text-secondary)] ml-2" />
          {[
            { code: "en", label: "EN" },
            { code: "hi", label: "हिं" },
            { code: "bn", label: "বাং" },
          ].map((lang) => (
            <button
              key={lang.code}
              onClick={() => setLanguage(lang.code)}
              className={`px-3 py-1.5 rounded-full text-sm font-semibold transition-all ${
                currentLanguage === lang.code
                  ? "bg-gradient-to-r from-teal-700 to-teal-500 text-white shadow-[0_12px_24px_-16px_rgba(14,165,164,0.9)]"
                  : "text-[var(--text-secondary)] hover:bg-white/70 dark:hover:bg-[#12313d]/70"
              }`}
            >
              {lang.label}
            </button>
          ))}
        </div>
      </div>

      <div className="relative z-10 px-6 py-8 text-center">
        <motion.div
          className="w-20 h-20 mx-auto mb-6 rounded-[1.75rem] bg-gradient-to-br from-teal-700 via-teal-500 to-sky-500 shadow-[0_28px_60px_-26px_rgba(14,165,164,0.7)] flex items-center justify-center"
          initial={{ opacity: 0, scale: 0.7, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          <span className="text-white text-4xl font-bold">S</span>
        </motion.div>

        <motion.h1
          className="text-4xl font-bold text-[var(--text-primary)] mb-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          {t("app_name")}
        </motion.h1>

        <motion.p
          className="text-lg text-[var(--text-secondary)] mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.45 }}
        >
          {t("tagline")}
        </motion.p>

        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {highlights.map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-white/74 dark:bg-[#0d222c]/80 rounded-full border border-white/55 dark:border-[#2e5561]/35 text-sm text-[var(--text-secondary)] backdrop-blur-xl shadow-sm"
            >
              <item.icon size={14} className="text-teal-600 dark:text-teal-300" />
              <span className="font-medium">{item.text}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-sm mx-auto">
          <button
            onClick={() => navigate("/login")}
            className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-teal-700 via-teal-500 to-sky-500 text-white font-semibold shadow-[0_20px_40px_-18px_rgba(14,165,164,0.75)] hover:-translate-y-0.5 transition-all"
          >
            {t("login")}
            <ArrowRight size={18} />
          </button>
          <button
            onClick={() => navigate("/signup")}
            className="flex-1 px-6 py-3 rounded-2xl border border-white/55 dark:border-[#2e5561]/35 bg-white/72 dark:bg-[#0d222c]/80 text-[var(--text-primary)] font-semibold hover:bg-white dark:hover:bg-[#12313d] transition-all backdrop-blur-xl"
          >
            {t("signup")}
          </button>
        </div>
      </div>

      <div className="relative z-10 px-6 py-10 max-w-lg mx-auto">
        <h2 className="text-center text-xl font-bold text-[var(--text-primary)] mb-6">
          What can SwasthAI do?
        </h2>

        <div className="grid grid-cols-2 gap-3">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="rounded-3xl p-5 border border-white/55 dark:border-[#2e5561]/35 bg-white/74 dark:bg-[#0d222c]/82 text-center backdrop-blur-xl shadow-[0_18px_40px_-28px_rgba(15,23,42,0.26)]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08, duration: 0.4 }}
              whileHover={{ y: -4 }}
            >
              <div className={`w-12 h-12 bg-gradient-to-br ${feature.color} rounded-2xl mx-auto mb-3 flex items-center justify-center shadow-[0_16px_30px_-18px_rgba(14,165,164,0.8)]`}>
                <feature.icon size={24} className="text-white" />
              </div>
              <h3 className="font-semibold text-[var(--text-primary)] text-sm mb-1">{feature.title}</h3>
              <p className="text-xs text-[var(--text-secondary)]">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="relative z-10 px-6 py-10 max-w-lg mx-auto">
        <h2 className="text-center text-xl font-bold text-[var(--text-primary)] mb-6">
          Simple Steps to Better Health
        </h2>

        <div className="space-y-3">
          {[
            { step: "1", title: "Create Profile", desc: "Add your health conditions and allergies" },
            { step: "2", title: "Upload or Speak", desc: "Take photo of prescription or describe symptoms" },
            { step: "3", title: "Get AI Insights", desc: "Receive personalized health information in your language" },
          ].map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-4 rounded-2xl p-4 border border-white/55 dark:border-[#2e5561]/35 bg-white/74 dark:bg-[#0d222c]/82 backdrop-blur-xl"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-700 to-sky-500 flex items-center justify-center text-white font-bold shadow-[0_16px_30px_-18px_rgba(14,165,164,0.8)]">
                {item.step}
              </div>
              <div>
                <h4 className="font-semibold text-[var(--text-primary)]">{item.title}</h4>
                <p className="text-sm text-[var(--text-secondary)]">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 px-6 pb-10 max-w-lg mx-auto">
        <div className="grid grid-cols-3 gap-3">
          {[
            { number: "1000+", label: "Users Trust Us" },
            { number: "50+", label: "Medicines" },
            { number: "3", label: "Languages" },
          ].map((stat, i) => (
            <div
              key={i}
              className="rounded-2xl p-4 text-center border border-white/55 dark:border-[#2e5561]/35 bg-white/74 dark:bg-[#0d222c]/82 backdrop-blur-xl"
            >
              <div className="text-2xl font-bold text-teal-700 dark:text-teal-300">{stat.number}</div>
              <div className="text-xs text-[var(--text-secondary)]">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 px-6 pb-10 max-w-lg mx-auto">
        <div className="bg-amber-50/88 dark:bg-amber-500/10 border border-amber-200/80 dark:border-amber-400/20 rounded-2xl p-4 backdrop-blur-xl">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-400 rounded-xl flex items-center justify-center flex-shrink-0 shadow-[0_16px_30px_-18px_rgba(245,158,11,0.8)]">
              <Shield size={20} className="text-white" />
            </div>
            <div>
              <h4 className="font-bold text-amber-800 dark:text-amber-200 mb-1">{t("disclaimer")}</h4>
              <p className="text-sm text-amber-700 dark:text-amber-300">{t("disclaimer_text")}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
