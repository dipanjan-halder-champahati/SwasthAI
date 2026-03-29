import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { SignIn } from "@clerk/clerk-react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  HeartPulse,
  Loader2,
  Shield,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { useAuth } from "../context/AuthContext";
import ClerkSetupNotice from "../components/auth/ClerkSetupNotice";
import BrandLockup from "../components/branding/BrandLockup";
import BrandMark from "../components/branding/BrandMark";
import { clerkAppearance } from "../utils/clerkAppearance";
import { AnimatedBackground } from "../components/ui";

const loginCopy = {
  en: {
    badge: "Trusted account access",
    title: "Return to your health dashboard",
    description:
      "Step back into reminders, medicine guidance, and symptom history in a calm space built for everyday care.",
    highlights: [
      "Quick access to reminders and care records",
      "Clear contrast across light and dark themes",
      "A calmer sign-in flow that stays inside SwasthAI",
    ],
    continueLine: (appName) => `Continue to your ${appName} account`,
    continueSubtitle:
      "Stay in the same calm flow while you open reminders, medicine guidance, and your health history.",
    checkingSession: "Checking your secure session...",
    info:
      "Your account keeps medicine details, reminders, and health history organized in one readable place.",
    noAccount: "Don't have an account?",
  },
  hi: {
    badge: "विश्वसनीय अकाउंट एक्सेस",
    title: "अपने हेल्थ डैशबोर्ड पर वापस आएँ",
    description:
      "रिमाइंडर, दवा संबंधी जानकारी और लक्षण इतिहास तक उसी शांत अनुभव में वापस पहुँचें, जो रोज़मर्रा की केयर के लिए बनाया गया है।",
    highlights: [
      "रिमाइंडर और केयर रिकॉर्ड तक तेज़ पहुँच",
      "लाइट और डार्क थीम में साफ़ कॉन्ट्रास्ट",
      "एक शांत साइन-इन अनुभव जो SwasthAI के भीतर ही रहता है",
    ],
    continueLine: (appName) => `${appName} अकाउंट में आगे बढ़ें`,
    continueSubtitle:
      "रिमाइंडर, दवा संबंधी जानकारी और हेल्थ इतिहास खोलते समय उसी शांत अनुभव में रहें।",
    checkingSession: "आपका सुरक्षित सत्र जाँचा जा रहा है...",
    info:
      "आपका अकाउंट दवाओं की जानकारी, रिमाइंडर और हेल्थ इतिहास को एक साफ़ जगह पर व्यवस्थित रखता है।",
    noAccount: "क्या आपका अकाउंट नहीं है?",
  },
  bn: {
    badge: "বিশ্বস্ত অ্যাকাউন্ট অ্যাক্সেস",
    title: "আপনার হেলথ ড্যাশবোর্ডে ফিরে আসুন",
    description:
      "রিমাইন্ডার, ওষুধের নির্দেশনা এবং লক্ষণের ইতিহাসে আবার ফিরুন, এমন এক শান্ত অভিজ্ঞতায় যা দৈনন্দিন কেয়ারের জন্য তৈরি।",
    highlights: [
      "রিমাইন্ডার ও কেয়ার রেকর্ডে দ্রুত প্রবেশ",
      "লাইট ও ডার্ক থিমে পরিষ্কার কনট্রাস্ট",
      "একটি শান্ত সাইন-ইন অভিজ্ঞতা যা SwasthAI-এর মধ্যেই থাকে",
    ],
    continueLine: (appName) => `${appName} অ্যাকাউন্টে এগিয়ে যান`,
    continueSubtitle:
      "রিমাইন্ডার, ওষুধের নির্দেশনা এবং স্বাস্থ্য ইতিহাস খোলার সময় একই শান্ত অভিজ্ঞতায় থাকুন।",
    checkingSession: "আপনার সুরক্ষিত সেশন যাচাই করা হচ্ছে...",
    info:
      "আপনার অ্যাকাউন্ট ওষুধের তথ্য, রিমাইন্ডার এবং স্বাস্থ্য ইতিহাসকে একটি সহজপাঠ্য জায়গায় গুছিয়ে রাখে।",
    noAccount: "আপনার কি অ্যাকাউন্ট নেই?",
  },
};

export default function LoginPageRefined() {
  const navigate = useNavigate();
  const location = useLocation();
  const { t, currentLanguage } = useLanguage();
  const { isAuthenticated, isClerkConfigured, loading } = useAuth();
  const copy = loginCopy[currentLanguage] || loginCopy.en;
  const redirectPath = location.state?.from?.pathname || "/dashboard";

  useEffect(() => {
    if (!loading && isAuthenticated) {
      navigate(redirectPath, { replace: true });
    }
  }, [isAuthenticated, loading, navigate, redirectPath]);

  return (
    <div className="auth-shell relative flex min-h-screen flex-col overflow-hidden">
      <AnimatedBackground />

      <div className="relative z-10 flex items-start justify-between gap-3 p-4 sm:p-6">
        <Link
          to="/"
          className="rounded-[1.5rem] border px-3 py-2.5 shadow-sm backdrop-blur-xl transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/30 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-teal-400/30 dark:focus-visible:ring-offset-[#0d2228]"
          style={{
            background: "var(--surface-elevated)",
            borderColor: "var(--glass-border)",
          }}
          aria-label="Go to SwasthAI home"
        >
          <BrandLockup size="sm" />
        </Link>

        <motion.button
          onClick={() => navigate("/")}
          className="inline-flex items-center gap-2 rounded-2xl border px-4 py-2.5 text-sm font-semibold text-[var(--text-secondary)] shadow-sm transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:text-[var(--text-primary)] hover:shadow-md backdrop-blur-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/30 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-teal-400/30 dark:focus-visible:ring-offset-[#0d2228]"
          style={{
            background: "var(--surface-elevated)",
            borderColor: "var(--glass-border)",
          }}
          whileHover={{ x: -4 }}
          whileTap={{ scale: 0.98 }}
        >
          <ArrowLeft size={18} />
          {t("back")}
        </motion.button>
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 items-center px-4 pb-10 sm:px-6">
        <div className="grid w-full gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <motion.section
            className="surface-hero hidden p-8 text-white lg:block"
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/10 px-3 py-1.5 text-sm font-semibold backdrop-blur-sm">
              <HeartPulse size={14} />
              {copy.badge}
            </div>

            <BrandMark
              size="xl"
              className="mt-6 shadow-[0_28px_48px_-26px_rgba(5,46,73,0.52)]"
            />

            <h1 className="mt-6 text-4xl font-bold tracking-tight">
              {copy.title}
            </h1>
            <p className="mt-4 max-w-md text-base leading-7 text-white/78">
              {copy.description}
            </p>

            <div className="mt-8 grid gap-3">
              {copy.highlights.map((item) => (
                <div
                  key={item}
                  className="inline-flex items-center gap-3 rounded-2xl border border-white/14 bg-white/10 px-4 py-3 text-sm font-medium backdrop-blur-sm"
                >
                  <Sparkles size={14} />
                  {item}
                </div>
              ))}
            </div>
          </motion.section>

          <motion.section
            className="surface-card w-full max-w-xl p-6 sm:p-8"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="mb-8 text-center">
              <BrandMark
                size="xl"
                className="mx-auto shadow-[0_28px_48px_-26px_rgba(14,165,164,0.4)]"
              />
              <h1 className="mt-5 text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                {t("login")}
              </h1>
              <p className="mt-2 text-base text-[var(--text-secondary)]">
                {copy.continueLine(t("app_name"))}
              </p>
              <p className="mt-2 text-sm leading-6 text-[var(--text-tertiary)]">
                {copy.continueSubtitle}
              </p>
            </div>

            {loading ? (
              <div className="flex min-h-[18rem] items-center justify-center rounded-[1.5rem] border border-[var(--border-color)] bg-[var(--surface-muted)]">
                <div className="text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--surface-highlight)] text-[var(--brand-strong)]">
                    <Loader2 size={22} className="animate-spin" />
                  </div>
                  <p className="mt-4 text-sm font-medium text-[var(--text-secondary)]">
                    {copy.checkingSession}
                  </p>
                </div>
              </div>
            ) : isClerkConfigured ? (
              <SignIn
                routing="hash"
                fallbackRedirectUrl={redirectPath}
                appearance={clerkAppearance}
              />
            ) : (
              <ClerkSetupNotice />
            )}

            <div className="mt-6 rounded-2xl border border-[var(--border-color)] bg-[var(--surface-muted)] p-4">
              <div className="flex items-start gap-3">
                <div className="icon-badge h-10 w-10 rounded-xl">
                  <Shield size={18} />
                </div>
                <p className="text-sm leading-6 text-[var(--text-secondary)]">
                  {copy.info}
                </p>
              </div>
            </div>

            <p className="mt-6 text-center text-sm text-[var(--text-secondary)]">
              {copy.noAccount}{" "}
              <Link
                to="/signup"
                className="rounded-md font-semibold text-teal-700 transition-colors duration-300 ease-in-out hover:text-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/25 dark:text-teal-300 dark:hover:text-teal-200"
              >
                {t("signup")}
              </Link>
            </p>
          </motion.section>
        </div>
      </div>
    </div>
  );
}

