import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  Bell,
  FileText,
  Globe,
  Heart,
  Languages,
  Mic,
  Moon,
  Shield,
  Stethoscope,
  Sun,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { useTheme } from "../context/ThemeContext";
import BrandLockup from "../components/branding/BrandLockup";
import BrandMark from "../components/branding/BrandMark";
import { AnimatedBackground } from "../components/ui";

const languageOptions = [
  { code: "en", label: "EN" },
  { code: "hi", label: "हि" },
  { code: "bn", label: "বা" },
];

const homeCopy = {
  en: {
    badge: "Health support made calm and clear",
    brandLabel: "Digital Care",
    heroDescription:
      "Your health companion for prescriptions, reminders, and symptom support in a calm care interface designed for both light and dark mode.",
    highlights: {
      voice: "Voice support",
      languages: "English, Hindi, and Bengali",
      guidance: "Built for everyday care guidance",
    },
    features: {
      prescription:
        "Scan prescriptions and turn complex medicine notes into simple guidance.",
      symptoms:
        "Describe how you feel and get health information in a calmer, clearer format.",
      reminders:
        "Keep your routine steady with reminders that stay readable all day.",
      memory:
        "Track your health story with prescriptions, symptoms, and care history together.",
    },
    overview: {
      kicker: "Daily care overview",
      title: "Your health in one view",
      stats: [
        { value: "24/7", label: "care access" },
        { value: "3", label: "languages" },
        { value: "1", label: "health hub" },
      ],
      cardTitle: "Calm, high-contrast layout",
      cardDescription:
        "Readable cards, richer hover states, and clearer spacing across themes.",
    },
    howItWorks: {
      kicker: "How it works",
      title: "Simple steps to better health",
      steps: [
        {
          step: "1",
          title: "Create your profile",
          description: "Add health conditions, allergies, and basic details once.",
        },
        {
          step: "2",
          title: "Upload or describe symptoms",
          description:
            "Scan prescriptions or explain how you feel in natural language.",
        },
        {
          step: "3",
          title: "Get practical support",
          description:
            "Receive health summaries, reminders, and organized memory in one place.",
        },
      ],
    },
    metrics: [
      { number: "1000+", label: "care moments" },
      { number: "50+", label: "medicines explained" },
      { number: "3", label: "languages supported" },
    ],
    footer: {
      kicker: "Professional care experience",
      title: "Built with clarity, trust, and accessibility in mind",
      description:
        "SwasthAI is designed to feel calm, readable, and dependable for people who need multilingual health guidance without unnecessary friction.",
      badges: ["Privacy-first", "Accessible UI", "Multilingual support"],
      trustTitle: "Website essentials",
      trustDescription:
        "Clear navigation, readable surfaces, a strong disclaimer, and consistent language support make the product feel production-ready.",
      makersTitle: "Created with care",
      makersDescription:
        "Made with love by Dipanjan and Ekadashi for a more human digital health experience.",
      note: "For informational support only. Not intended for emergency care decisions.",
      copyright: "© 2026 SwasthAI. All rights reserved.",
    },
  },
  hi: {
    badge: "स्वास्थ्य सहायता अब शांत और स्पष्ट",
    brandLabel: "डिजिटल केयर",
    heroDescription:
      "पर्चियों, रिमाइंडरों और लक्षण सहायता के लिए आपका स्वास्थ्य साथी, जिसे लाइट और डार्क दोनों मोड में शांत और स्पष्ट अनुभव देने के लिए बनाया गया है।",
    highlights: {
      voice: "वॉइस सपोर्ट",
      languages: "अंग्रेज़ी, हिन्दी और बांग्ला",
      guidance: "रोज़मर्रा की देखभाल के लिए तैयार",
    },
    features: {
      prescription:
        "पर्ची स्कैन करें और जटिल दवा निर्देशों को सरल मार्गदर्शन में बदलें।",
      symptoms:
        "आप कैसा महसूस कर रहे हैं बताएं और जानकारी को अधिक शांत, स्पष्ट रूप में देखें।",
      reminders:
        "ऐसे रिमाइंडर रखें जो पूरे दिन पढ़ने में आसान और व्यवस्थित रहें।",
      memory:
        "पर्चियों, लक्षणों और देखभाल इतिहास को एक ही जगह पर सहेजें।",
    },
    overview: {
      kicker: "दैनिक देखभाल झलक",
      title: "एक नज़र में आपका स्वास्थ्य",
      stats: [
        { value: "24/7", label: "केयर एक्सेस" },
        { value: "3", label: "भाषाएँ" },
        { value: "1", label: "हेल्थ हब" },
      ],
      cardTitle: "शांत और स्पष्ट लेआउट",
      cardDescription:
        "पढ़ने में आसान कार्ड, बेहतर होवर प्रभाव और हर थीम में साफ़ स्पेसिंग।",
    },
    howItWorks: {
      kicker: "यह कैसे काम करता है",
      title: "बेहतर स्वास्थ्य के लिए आसान कदम",
      steps: [
        {
          step: "1",
          title: "अपनी प्रोफ़ाइल बनाएं",
          description:
            "स्वास्थ्य स्थितियाँ, एलर्जी और बुनियादी विवरण एक बार जोड़ें।",
        },
        {
          step: "2",
          title: "पर्ची अपलोड करें या लक्षण बताएं",
          description:
            "पर्ची स्कैन करें या प्राकृतिक भाषा में अपनी परेशानी समझाएं।",
        },
        {
          step: "3",
          title: "व्यावहारिक सहायता पाएं",
          description:
            "एक ही जगह पर स्वास्थ्य सारांश, रिमाइंडर और व्यवस्थित हेल्थ मेमोरी पाएं।",
        },
      ],
    },
    metrics: [
      { number: "1000+", label: "केयर मोमेंट्स" },
      { number: "50+", label: "समझाई गई दवाएं" },
      { number: "3", label: "समर्थित भाषाएँ" },
    ],
    footer: {
      kicker: "प्रोफेशनल केयर अनुभव",
      title: "स्पष्टता, भरोसे और सुलभता को ध्यान में रखकर बनाया गया",
      description:
        "SwasthAI को शांत, पढ़ने में आसान और भरोसेमंद अनुभव देने के लिए डिज़ाइन किया गया है, ताकि बहुभाषी स्वास्थ्य सहायता सहज लगे।",
      badges: ["प्राइवेसी-फर्स्ट", "सुलभ UI", "बहुभाषी सपोर्ट"],
      trustTitle: "वेबसाइट के ज़रूरी तत्व",
      trustDescription:
        "स्पष्ट नेविगेशन, पढ़ने में आसान सतहें, मजबूत डिस्क्लेमर और लगातार भाषा समर्थन इसे अधिक प्रोफेशनल बनाते हैं।",
      makersTitle: "सावधानी से तैयार",
      makersDescription:
        "Dipanjan और Ekadashi द्वारा प्यार से बनाया गया, ताकि डिजिटल हेल्थ अनुभव अधिक मानवीय लगे।",
      note: "यह केवल जानकारी के लिए है। इमरजेंसी देखभाल के फैसलों के लिए इसका उपयोग न करें।",
      copyright: "© 2026 SwasthAI. सर्वाधिकार सुरक्षित।",
    },
  },
  bn: {
    badge: "স্বাস্থ্য সহায়তা এখন আরও শান্ত ও পরিষ্কার",
    brandLabel: "ডিজিটাল কেয়ার",
    heroDescription:
      "প্রেসক্রিপশন, রিমাইন্ডার এবং লক্ষণ সহায়তার জন্য আপনার স্বাস্থ্যসঙ্গী, যা লাইট ও ডার্ক দুই মোডেই শান্ত এবং পরিষ্কার অভিজ্ঞতা দেয়।",
    highlights: {
      voice: "ভয়েস সাপোর্ট",
      languages: "ইংরেজি, হিন্দি এবং বাংলা",
      guidance: "প্রতিদিনের স্বাস্থ্য সহায়তার জন্য তৈরি",
    },
    features: {
      prescription:
        "প্রেসক্রিপশন স্ক্যান করে জটিল ওষুধের নির্দেশনাকে সহজ ভাষায় বুঝুন।",
      symptoms:
        "আপনি কেমন অনুভব করছেন বলুন এবং স্বাস্থ্য তথ্যকে আরও পরিষ্কারভাবে দেখুন।",
      reminders:
        "এমন রিমাইন্ডার রাখুন যা সারাদিন পড়তে সহজ এবং গুছানো থাকে।",
      memory:
        "প্রেসক্রিপশন, লক্ষণ এবং যত্নের ইতিহাস একসাথে সংরক্ষণ করুন।",
    },
    overview: {
      kicker: "দৈনন্দিন কেয়ারের সারাংশ",
      title: "এক জায়গায় আপনার স্বাস্থ্য",
      stats: [
        { value: "24/7", label: "কেয়ার অ্যাক্সেস" },
        { value: "3", label: "ভাষা" },
        { value: "1", label: "হেলথ হাব" },
      ],
      cardTitle: "শান্ত, উচ্চ-কনট্রাস্ট লেআউট",
      cardDescription:
        "সহজে পড়া যায় এমন কার্ড, উন্নত হোভার স্টেট এবং সব থিমে পরিষ্কার স্পেসিং।",
    },
    howItWorks: {
      kicker: "কিভাবে কাজ করে",
      title: "ভালো স্বাস্থ্যের জন্য সহজ ধাপ",
      steps: [
        {
          step: "1",
          title: "আপনার প্রোফাইল তৈরি করুন",
          description:
            "স্বাস্থ্য সমস্যা, এলার্জি এবং প্রয়োজনীয় তথ্য একবার যোগ করুন।",
        },
        {
          step: "2",
          title: "প্রেসক্রিপশন আপলোড করুন বা লক্ষণ বলুন",
          description:
            "প্রেসক্রিপশন স্ক্যান করুন বা স্বাভাবিক ভাষায় আপনার সমস্যা ব্যাখ্যা করুন।",
        },
        {
          step: "3",
          title: "প্রয়োজনীয় সহায়তা পান",
          description:
            "এক জায়গায় স্বাস্থ্য সারাংশ, রিমাইন্ডার এবং সাজানো হেলথ মেমরি পান।",
        },
      ],
    },
    metrics: [
      { number: "1000+", label: "কেয়ার মোমেন্টস" },
      { number: "50+", label: "ব্যাখ্যা করা ওষুধ" },
      { number: "3", label: "সমর্থিত ভাষা" },
    ],
    footer: {
      kicker: "পেশাদার কেয়ার অভিজ্ঞতা",
      title: "স্বচ্ছতা, ভরসা এবং সহজ ব্যবহারের কথা ভেবে তৈরি",
      description:
        "SwasthAI এমনভাবে ডিজাইন করা হয়েছে যাতে বহুভাষিক স্বাস্থ্য সহায়তা শান্ত, সহজে পড়া যায় এবং বিশ্বাসযোগ্য মনে হয়।",
      badges: ["প্রাইভেসি-ফার্স্ট", "সহজ UI", "বহুভাষিক সাপোর্ট"],
      trustTitle: "একটি পেশাদার ওয়েবসাইটের ভিত্তি",
      trustDescription:
        "পরিষ্কার নেভিগেশন, পড়তে সহজ কার্ড, শক্তিশালী ডিসক্লেমার এবং স্থির ভাষা সাপোর্ট পুরো অভিজ্ঞতাকে আরও পরিণত করে।",
      makersTitle: "যত্ন নিয়ে তৈরি",
      makersDescription:
        "Dipanjan এবং Ekadashi-এর ভালবাসা দিয়ে তৈরি, যেন ডিজিটাল হেলথ অভিজ্ঞতা আরও মানবিক হয়।",
      note: "এটি শুধু তথ্যভিত্তিক সহায়তার জন্য। জরুরি চিকিৎসার সিদ্ধান্তের জন্য নয়।",
      copyright: "© 2026 SwasthAI. সর্বস্বত্ব সংরক্ষিত।",
    },
  },
};

export default function HomePageRefined() {
  const navigate = useNavigate();
  const { t, setLanguage, currentLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const copy = homeCopy[currentLanguage] || homeCopy.en;
  const isDark = theme === "dark";
  const controlIconStyle = {
    color: isDark ? "#b2c9c3" : "#33515c",
  };
  const activeLanguageButtonStyle = {
    background:
      "linear-gradient(135deg, #0f766e 0%, #14b8a6 58%, #38bdf8 100%)",
    color: "#ffffff",
    borderColor: "transparent",
    boxShadow: isDark
      ? "0 14px 28px -16px rgba(45, 212, 191, 0.82)"
      : "0 14px 28px -16px rgba(14, 165, 164, 0.52)",
  };
  const getLanguageButtonStyle = (active) =>
    active
      ? activeLanguageButtonStyle
      : {
          background: "transparent",
          color: isDark ? "#c2d8d2" : "#21424d",
          borderColor: "transparent",
          boxShadow: "none",
        };
  const cardHoverClass =
    "transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:scale-[1.02] hover:shadow-lg dark:hover:scale-[1.01]";
  const panelHoverClass =
    "transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:scale-[1.02] hover:shadow-lg dark:hover:scale-[1.01]";
  const overviewStatCardClass = isDark
    ? "rounded-3xl border border-white/10 bg-white/10 p-3 text-center shadow-sm backdrop-blur-md transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:scale-[1.02] hover:border-teal-300/20 hover:bg-white/11 hover:shadow-[0_18px_34px_-24px_rgba(2,12,18,0.74),0_0_0_1px_rgba(45,212,191,0.08)]"
    : `surface-panel p-3 text-center ${panelHoverClass}`;
  const stepBadgeClass = isDark
    ? "from-teal-700 to-sky-500 text-white shadow-[0_16px_30px_-18px_rgba(14,165,164,0.8)]"
    : "border border-teal-200/80 from-teal-100 to-sky-200 text-teal-900 shadow-[0_14px_28px_-20px_rgba(14,165,164,0.28)]";
  const loginButtonClass = isDark
    ? "bg-teal-100 text-slate-900 shadow-[0_20px_35px_-20px_rgba(2,12,18,0.82)] hover:bg-cyan-50 hover:text-slate-950 hover:shadow-[0_24px_38px_-20px_rgba(2,12,18,0.88)] focus-visible:ring-white/45 focus-visible:ring-offset-[#0b444e]"
    : "bg-white text-teal-800 shadow-[0_20px_35px_-20px_rgba(5,46,73,0.7)] hover:bg-white/95 hover:brightness-105 hover:shadow-lg focus-visible:ring-white/70 focus-visible:ring-offset-teal-700";

  const features = [
    {
      icon: FileText,
      title: t("scan_prescription"),
      description: copy.features.prescription,
      iconShellStyle: {
        background:
          "linear-gradient(135deg, #0f766e 0%, #14b8a6 58%, #34d399 100%)",
        border: isDark
          ? "1px solid rgba(255, 255, 255, 0.1)"
          : "1px solid rgba(255, 255, 255, 0.55)",
        boxShadow: "0 18px 30px -18px rgba(14, 165, 164, 0.66)",
      },
    },
    {
      icon: Stethoscope,
      title: t("check_symptoms"),
      description: copy.features.symptoms,
      iconShellStyle: {
        background:
          "linear-gradient(135deg, #0369a1 0%, #0ea5e9 56%, #38bdf8 100%)",
        border: isDark
          ? "1px solid rgba(255, 255, 255, 0.1)"
          : "1px solid rgba(255, 255, 255, 0.55)",
        boxShadow: "0 18px 30px -18px rgba(14, 165, 233, 0.62)",
      },
    },
    {
      icon: Bell,
      title: t("view_reminders"),
      description: copy.features.reminders,
      iconShellStyle: {
        background:
          "linear-gradient(135deg, #d97706 0%, #f59e0b 54%, #fb923c 100%)",
        border: isDark
          ? "1px solid rgba(255, 255, 255, 0.1)"
          : "1px solid rgba(255, 255, 255, 0.55)",
        boxShadow: "0 18px 30px -18px rgba(245, 158, 11, 0.64)",
      },
    },
    {
      icon: Heart,
      title: t("health_memory"),
      description: copy.features.memory,
      iconShellStyle: {
        background:
          "linear-gradient(135deg, #0f766e 0%, #14b8a6 56%, #06b6d4 100%)",
        border: isDark
          ? "1px solid rgba(255, 255, 255, 0.1)"
          : "1px solid rgba(255, 255, 255, 0.55)",
        boxShadow: "0 18px 30px -18px rgba(8, 145, 178, 0.62)",
      },
    },
  ];

  const highlights = [
    { icon: Mic, text: copy.highlights.voice },
    { icon: Languages, text: copy.highlights.languages },
    { icon: Shield, text: copy.highlights.guidance },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden">
      <AnimatedBackground variant="grid" />

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col gap-3 px-4 pt-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <Link
          to="/"
          className="self-start rounded-[1.5rem] border px-3 py-2.5 shadow-sm backdrop-blur-xl transition-all duration-200 ease-in-out hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/30 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-teal-400/30 dark:focus-visible:ring-offset-[#0d2228]"
          style={{
            background: "var(--surface-elevated)",
            borderColor: "var(--glass-border)",
          }}
          aria-label="Go to SwasthAI home"
        >
          <BrandLockup size="md" />
        </Link>

        <div className="flex flex-wrap items-center justify-end gap-3">
          <button
            onClick={toggleTheme}
            className="flex h-11 w-11 items-center justify-center rounded-2xl border text-[var(--text-secondary)] shadow-sm backdrop-blur-xl transition-all duration-200 ease-in-out hover:-translate-y-0.5 hover:scale-[1.02] hover:text-[var(--text-primary)] hover:shadow-lg active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/30 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-teal-400/30 dark:focus-visible:ring-offset-[#0d2228]"
            style={{
              background: "var(--surface-elevated)",
              borderColor: "var(--glass-border)",
            }}
            aria-label="Toggle theme"
          >
            {theme === "light" ? (
              <Moon size={18} style={controlIconStyle} />
            ) : (
              <Sun size={18} style={controlIconStyle} />
            )}
          </button>

          <div
            className="flex items-center gap-1 rounded-full border px-2 py-1.5 shadow-sm backdrop-blur-xl"
            style={{
              background: "var(--surface-elevated)",
              borderColor: "var(--glass-border)",
            }}
          >
            <Globe size={16} className="ml-2" style={controlIconStyle} />
            {languageOptions.map((language) => (
              <button
                key={language.code}
                onClick={() => setLanguage(language.code)}
                className="rounded-full border px-3 py-1.5 text-sm font-semibold transition-all duration-200 ease-in-out hover:-translate-y-0.5 hover:scale-[1.02] hover:shadow-md active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/30 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-teal-400/30 dark:focus-visible:ring-offset-[#0d2228]"
                style={getLanguageButtonStyle(
                  currentLanguage === language.code,
                )}
              >
                {language.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col gap-8 px-4 pb-12 pt-6 sm:px-6 lg:gap-10">
        <motion.section
          className="surface-hero grid gap-8 px-6 py-7 text-white sm:px-8 sm:py-9 lg:grid-cols-[1.18fr_minmax(0,24rem)] lg:items-center lg:gap-8 xl:grid-cols-[1.22fr_minmax(0,25rem)] xl:px-10 xl:py-10"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          <div className="relative z-10">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/24 bg-white/12 px-3 py-1.5 text-sm font-semibold text-white/95 backdrop-blur-sm">
              <Activity size={14} className="text-white" />
              {copy.badge}
            </div>

            <div className="mb-5 flex items-center gap-4">
              <BrandMark
                size="xl"
                className="shrink-0 shadow-[0_28px_48px_-26px_rgba(5,46,73,0.52)]"
              />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/78">
                  {copy.brandLabel}
                </p>
                <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
                  {t("app_name")}
                </h1>
              </div>
            </div>

            <p className="max-w-xl text-lg leading-8 text-white/90 sm:text-xl">
              {copy.heroDescription}
            </p>

            <div className="mt-6 flex flex-wrap gap-2.5">
              {highlights.map((item) => (
                <div
                  key={item.text}
                  className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/12 px-3.5 py-2 text-sm font-medium text-white/95 backdrop-blur-sm transition-all duration-200 ease-in-out hover:-translate-y-0.5 hover:scale-[1.02] hover:bg-white/18 hover:shadow-lg"
                >
                  <item.icon size={14} className="text-white" />
                  <span>{item.text}</span>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                onClick={() => navigate("/login")}
                className={`group flex h-12 items-center justify-center gap-2 rounded-2xl px-6 text-base font-semibold transition-all duration-200 ease-in-out hover:-translate-y-0.5 hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${loginButtonClass}`}
              >
                {t("login")}
                <ArrowRight
                  size={18}
                  className="transition-transform duration-200 ease-in-out group-hover:translate-x-0.5"
                />
              </button>
              <button
                onClick={() => navigate("/signup")}
                className="flex h-12 items-center justify-center rounded-2xl border border-white/28 bg-white/12 px-6 text-base font-semibold text-white backdrop-blur-sm transition-all duration-200 ease-in-out hover:-translate-y-0.5 hover:scale-[1.02] hover:border-white/40 hover:bg-white/18 hover:shadow-lg active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-teal-700"
              >
                {t("signup")}
              </button>
            </div>
          </div>

          <div className="relative z-10 lg:justify-self-end lg:w-full lg:max-w-[25rem]">
            <motion.div
              className={`surface-card space-y-4 p-4 text-[var(--text-primary)] sm:p-5 ${cardHoverClass}`}
              whileHover={{ y: isDark ? -2 : -4 }}
              transition={{ duration: 0.22 }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="section-kicker text-[var(--text-secondary)]">
                    {copy.overview.kicker}
                  </p>
                  <h2 className="section-title mt-1">{copy.overview.title}</h2>
                </div>
                <div className="icon-badge-accent h-10 w-10 rounded-xl">
                  <Heart size={18} className="text-white" />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                {copy.overview.stats.map((stat) => (
                  <motion.div
                    key={stat.label}
                    className={overviewStatCardClass}
                  >
                    <div
                      className={
                        isDark
                          ? "text-xl font-bold text-white/90"
                          : "text-xl font-bold text-[var(--brand-strong)]"
                      }
                    >
                      {stat.value}
                    </div>
                    <div
                      className={
                        isDark
                          ? "mt-1 text-xs font-medium text-white/75"
                          : "mt-1 text-xs font-medium text-[var(--text-secondary)]"
                      }
                    >
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
              <div className={`surface-outline flex items-center gap-3 p-3 hover:border-teal-300/50 hover:bg-[var(--surface-highlight)] ${panelHoverClass}`}>
                <div className="icon-badge h-10 w-10 rounded-xl">
                  <Shield size={18} className="text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                    {copy.overview.cardTitle}
                  </p>
                  <p className="text-sm text-[var(--text-secondary)]">
                    {copy.overview.cardDescription}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.section>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className={`group surface-card relative overflow-hidden p-5 md:min-h-[14rem] ${cardHoverClass}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08, duration: 0.4 }}
              whileHover={{ y: isDark ? -4 : -6 }}
            >
              <div
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 ease-in-out dark:bg-[radial-gradient(circle_at_50%_-10%,rgba(167,243,208,0.16),transparent_46%),linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0.01))] dark:group-hover:opacity-100"
              />
              <div className="relative z-10">
                <div
                  className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl transition-all duration-200 ease-in-out group-hover:scale-[1.02] group-hover:brightness-105 group-hover:shadow-lg"
                  style={feature.iconShellStyle}
                >
                  <feature.icon
                    size={22}
                    strokeWidth={2.1}
                    className="text-white"
                  />
                </div>
                <h3 className="text-base font-semibold text-[var(--text-primary)]">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className={`surface-card p-6 ${cardHoverClass}`}>
            <p className="section-kicker text-[var(--text-secondary)]">
              {copy.howItWorks.kicker}
            </p>
            <h2 className="section-title mt-2">{copy.howItWorks.title}</h2>
            <div className="mt-5 space-y-4">
              {copy.howItWorks.steps.map((item) => (
                <motion.div
                  key={item.step}
                  className={`surface-panel flex items-start gap-4 p-4 ${panelHoverClass}`}
                  whileHover={{ x: isDark ? 1 : 2, y: -1 }}
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-base font-bold ${stepBadgeClass}`}
                  >
                    {item.step}
                  </div>
                  <div>
                    <h4 className="text-base font-semibold text-[var(--text-primary)]">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-sm leading-6 text-[var(--text-secondary)]">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="grid gap-4">
            <div className={`surface-card grid grid-cols-3 gap-3 p-5 text-center ${cardHoverClass}`}>
              {copy.metrics.map((stat) => (
                <motion.div
                  key={stat.label}
                  className={`surface-panel p-4 ${panelHoverClass}`}
                  whileHover={{ y: isDark ? -1 : -2 }}
                >
                  <div className="text-2xl font-bold text-teal-700 dark:text-teal-300">
                    {stat.number}
                  </div>
                  <div className="mt-1 text-xs font-medium text-[var(--text-secondary)]">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>

            <div className={`rounded-[1.75rem] border border-amber-200/80 bg-amber-50/88 p-5 backdrop-blur-xl hover:scale-[1.01] dark:border-amber-300/20 dark:bg-amber-500/10 ${cardHoverClass}`}>
              <div className="flex items-start gap-3">
                <div className="icon-badge-accent shrink-0">
                  <Shield size={18} className="text-white" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-amber-800 dark:text-amber-200">
                    {t("disclaimer")}
                  </h4>
                  <p className="mt-1 text-sm leading-6 text-amber-700 dark:text-amber-300">
                    {t("disclaimer_text")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={`surface-card p-6 sm:p-7 ${cardHoverClass}`}>
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="section-kicker text-[var(--text-secondary)]">
                {copy.footer.kicker}
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                {copy.footer.title}
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--text-secondary)] sm:text-base">
                {copy.footer.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2.5">
                {copy.footer.badges.map((badge) => (
                  <span key={badge} className="chip">
                    {badge}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className={`surface-panel p-4 ${panelHoverClass}`}>
                <p className="section-kicker text-[var(--text-secondary)]">
                  {copy.footer.trustTitle}
                </p>
                <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">
                  {copy.footer.trustDescription}
                </p>
              </div>

              <div className={`surface-panel p-4 ${panelHoverClass}`}>
                <p className="section-kicker text-[var(--text-secondary)]">
                  {copy.footer.makersTitle}
                </p>
                <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">
                  {copy.footer.makersDescription}
                </p>
              </div>
            </div>
          </div>

          <div className="soft-divider mt-6 pt-4">
            <div className="flex flex-col gap-2 text-sm text-[var(--text-secondary)] sm:flex-row sm:items-center sm:justify-between">
              <p>{copy.footer.copyright}</p>
              <p>{copy.footer.note}</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
