import { useEffect } from "react";
import { SignUp } from "@clerk/clerk-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Heart,
  Loader2,
  Shield,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { useAuth } from "../context/AuthContext";
import ClerkSetupNotice from "../components/auth/ClerkSetupNotice";
import BrandLockup from "../components/branding/BrandLockup";
import BrandMark from "../components/branding/BrandMark";
import { AnimatedBackground } from "../components/ui";
import { clerkAppearance } from "../utils/clerkAppearance";

const signupCopy = {
  en: {
    badge: "Calm account setup",
    title: "Create your care account without leaving the app",
    description:
      "Start your SwasthAI account in the same calm interface, then complete your age, gender, conditions, and allergies from the first login popup or your profile.",
    highlights: [
      "Private email and password account setup",
      "No full-page auth redirect in this flow",
      "Finish your health profile after signup",
    ],
    createSubtitle:
      "Create your account to save reminders, medicine guidance, and health history in one place.",
    checkingSession: "Checking your secure session...",
    info:
      "After signup, the first popup can collect age, gender, allergies, conditions, and language preferences. You can also refine everything later from Profile.",
    hasAccount: "Already have an account?",
  },
  hi: {
    badge: "शांत अकाउंट सेटअप",
    title: "ऐप छोड़े बिना अपना केयर अकाउंट बनाइए",
    description:
      "उसी शांत इंटरफ़ेस में अपना SwasthAI अकाउंट शुरू करें, फिर पहली लॉगिन पॉपअप या प्रोफ़ाइल से आयु, लिंग, स्थितियाँ और एलर्जी पूरी करें।",
    highlights: [
      "निजी ईमेल और पासवर्ड आधारित अकाउंट सेटअप",
      "इस फ्लो में कोई फुल-पेज रीडायरेक्ट नहीं",
      "साइनअप के बाद अपनी हेल्थ प्रोफ़ाइल पूरी करें",
    ],
    createSubtitle:
      "रिमाइंडर, दवा संबंधी जानकारी और हेल्थ इतिहास को एक जगह सेव करने के लिए अपना अकाउंट बनाइए।",
    checkingSession: "आपका सुरक्षित सत्र जाँचा जा रहा है...",
    info:
      "साइनअप के बाद पहली पॉपअप आयु, लिंग, एलर्जी, स्वास्थ्य स्थितियाँ और भाषा पसंद पूछ सकती है। बाद में आप Profile से सब कुछ बदल भी सकते हैं।",
    hasAccount: "क्या आपका पहले से अकाउंट है?",
  },
  bn: {
    badge: "শান্ত অ্যাকাউন্ট সেটআপ",
    title: "অ্যাপ না ছেড়েই আপনার কেয়ার অ্যাকাউন্ট তৈরি করুন",
    description:
      "একই শান্ত ইন্টারফেসে আপনার SwasthAI অ্যাকাউন্ট শুরু করুন, তারপর প্রথম লগইন পপআপ বা প্রোফাইল থেকে বয়স, লিঙ্গ, সমস্যা ও অ্যালার্জি পূরণ করুন।",
    highlights: [
      "ব্যক্তিগত ইমেল ও পাসওয়ার্ড ভিত্তিক অ্যাকাউন্ট সেটআপ",
      "এই ফ্লোতে কোনও ফুল-পেজ রিডাইরেক্ট নেই",
      "সাইনআপের পরে আপনার হেলথ প্রোফাইল পূরণ করুন",
    ],
    createSubtitle:
      "রিমাইন্ডার, ওষুধের নির্দেশনা এবং স্বাস্থ্য ইতিহাস এক জায়গায় সেভ করতে আপনার অ্যাকাউন্ট তৈরি করুন।",
    checkingSession: "আপনার সুরক্ষিত সেশন যাচাই করা হচ্ছে...",
    info:
      "সাইনআপের পরে প্রথম পপআপে বয়স, লিঙ্গ, অ্যালার্জি, স্বাস্থ্য সমস্যা এবং ভাষা পছন্দ নেওয়া যেতে পারে। পরে Profile থেকেও সব বদলাতে পারবেন।",
    hasAccount: "আপনার কি আগে থেকেই অ্যাকাউন্ট আছে?",
  },
};

export default function SignupPageRefined() {
  const navigate = useNavigate();
  const location = useLocation();
  const { t, currentLanguage } = useLanguage();
  const { isAuthenticated, isClerkConfigured, loading } = useAuth();
  const copy = signupCopy[currentLanguage] || signupCopy.en;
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
        <div className="grid w-full gap-6 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
          <motion.section
            className="surface-hero hidden p-8 text-white lg:block"
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/10 px-3 py-1.5 text-sm font-semibold backdrop-blur-sm">
              <Sparkles size={14} />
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
                  <Heart size={14} />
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
                {t("signup")}
              </h1>
              <p className="mt-2 text-base text-[var(--text-secondary)]">
                {copy.createSubtitle}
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
              <SignUp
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
              {copy.hasAccount}{" "}
              <Link
                to="/login"
                className="rounded-md font-semibold text-teal-700 transition-colors duration-300 ease-in-out hover:text-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/25 dark:text-teal-300 dark:hover:text-teal-200"
              >
                {t("login")}
              </Link>
            </p>
          </motion.section>
        </div>
      </div>
    </div>
  );
}
