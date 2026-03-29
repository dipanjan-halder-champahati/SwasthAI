import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Activity,
  Bell,
  ChevronRight,
  Clock,
  FileText,
  Heart,
  Shield,
  Stethoscope,
} from "lucide-react";
import toast from "react-hot-toast";
import { useLanguage } from "../context/LanguageContext";
import { useAuth } from "../context/AuthContext";
import { useHealth } from "../context/HealthContext";
import { useTheme } from "../context/ThemeContext";
import FirstLoginHealthIntakeModal from "../components/profile/FirstLoginHealthIntakeModal";

const dashboardCopy = {
  en: {
    greetings: {
      morning: "Good morning",
      afternoon: "Good afternoon",
      evening: "Good evening",
    },
    heroDescription:
      "Your daily health dashboard is ready with reminders, quick actions, and recent care activity in a wider, easier-to-scan layout.",
    actionDescriptions: {
      prescription:
        "Capture medicine details and keep them easy to review.",
      symptoms:
        "Check how you feel and keep symptom notes organized.",
      reminders:
        "Keep medication times visible throughout the day.",
      history:
        "Revisit your care journey without hunting across screens.",
    },
    stats: {
      prescriptions: "Prescriptions",
      checks: "Checks",
      activeReminders: "Active reminders",
      careTags: "Care tags",
    },
    highlights: {
      activeReminders: "Active reminders",
      careRecords: "Care records",
      healthTags: "Health tags",
      profileStatus: "Profile status",
    },
    nextReminder: "Next reminder",
    stayOnTrack: "Stay on track today",
    doseNotAdded: "Dose not added",
    timePending: "Time pending",
    ready: "Ready",
    reminderTiming: (dose, time) => `${dose} at ${time}`,
    reminderSupport:
      "Add a reminder to keep medication routines visible on the dashboard.",
    openReminders: "Open reminders",
    open: "Open",
    viewAll: "View all",
    recentActivity: "Recent activity",
    prescriptionAnalyzed: "Prescription analyzed",
    medicinesOn: (count, date) => `${count} medicines on ${date}`,
    symptomCheck: "Symptom check",
    startMessage:
      "Start by scanning a prescription or checking your symptoms.",
    intakeSaveError: "Could not save your care profile.",
    intakeSaveSuccess: "Care details saved to your profile.",
  },
  hi: {
    greetings: {
      morning: "सुप्रभात",
      afternoon: "नमस्कार",
      evening: "शुभ संध्या",
    },
    heroDescription:
      "आपका दैनिक हेल्थ डैशबोर्ड रिमाइंडर, त्वरित एक्शन और हाल की केयर गतिविधियों के साथ तैयार है, ताकि सब कुछ ज्यादा साफ और आसान लगे।",
    actionDescriptions: {
      prescription:
        "दवाओं की जानकारी कैप्चर करें और उसे आसानी से दोबारा देख सकें।",
      symptoms:
        "आप कैसा महसूस कर रहे हैं, यह जांचें और लक्षणों को व्यवस्थित रखें।",
      reminders:
        "दिन भर दवा लेने का समय साफ़ तौर पर सामने रखें।",
      history:
        "अलग-अलग स्क्रीन में खोजे बिना अपनी केयर यात्रा फिर से देखें।",
    },
    stats: {
      prescriptions: "पर्चियाँ",
      checks: "जांचें",
      activeReminders: "सक्रिय रिमाइंडर",
      careTags: "केयर टैग",
    },
    highlights: {
      activeReminders: "सक्रिय रिमाइंडर",
      careRecords: "केयर रिकॉर्ड",
      healthTags: "हेल्थ टैग",
      profileStatus: "प्रोफ़ाइल स्थिति",
    },
    nextReminder: "अगला रिमाइंडर",
    stayOnTrack: "आज अपनी दिनचर्या बनाए रखें",
    doseNotAdded: "खुराक नहीं जोड़ी गई",
    timePending: "समय लंबित है",
    ready: "तैयार",
    reminderTiming: (dose, time) => `${dose} ${time} पर`,
    reminderSupport:
      "डैशबोर्ड पर दवा की दिनचर्या साफ़ दिखती रहे, इसके लिए रिमाइंडर जोड़ें।",
    openReminders: "रिमाइंडर खोलें",
    open: "खोलें",
    viewAll: "सभी देखें",
    recentActivity: "हाल की गतिविधि",
    prescriptionAnalyzed: "पर्ची का विश्लेषण",
    medicinesOn: (count, date) => `${date} को ${count} दवाएँ`,
    symptomCheck: "लक्षण जांच",
    startMessage:
      "शुरुआत पर्ची स्कैन करके या अपने लक्षण जांचकर करें।",
    intakeSaveError: "आपकी केयर प्रोफ़ाइल सेव नहीं हो सकी।",
    intakeSaveSuccess: "केयर विवरण आपकी प्रोफ़ाइल में सेव हो गए।",
  },
  bn: {
    greetings: {
      morning: "সুপ্রভাত",
      afternoon: "নমস্কার",
      evening: "শুভ সন্ধ্যা",
    },
    heroDescription:
      "আপনার দৈনিক হেলথ ড্যাশবোর্ড রিমাইন্ডার, দ্রুত কাজ এবং সাম্প্রতিক কেয়ার কার্যকলাপসহ প্রস্তুত, যাতে সবকিছু আরও পরিষ্কার ও সহজে দেখা যায়।",
    actionDescriptions: {
      prescription:
        "ওষুধের তথ্য ধরে রাখুন এবং সহজে পরে দেখে নিতে পারবেন।",
      symptoms:
        "আপনি কেমন অনুভব করছেন তা পরীক্ষা করুন এবং লক্ষণগুলো গুছিয়ে রাখুন।",
      reminders:
        "সারাদিন ওষুধের সময় চোখের সামনে রাখতে সাহায্য করুন।",
      history:
        "এক স্ক্রিন থেকে আরেক স্ক্রিনে না খুঁজে আপনার কেয়ার যাত্রা ফিরে দেখুন।",
    },
    stats: {
      prescriptions: "প্রেসক্রিপশন",
      checks: "চেক",
      activeReminders: "সক্রিয় রিমাইন্ডার",
      careTags: "কেয়ার ট্যাগ",
    },
    highlights: {
      activeReminders: "সক্রিয় রিমাইন্ডার",
      careRecords: "কেয়ার রেকর্ড",
      healthTags: "হেলথ ট্যাগ",
      profileStatus: "প্রোফাইল স্ট্যাটাস",
    },
    nextReminder: "পরের রিমাইন্ডার",
    stayOnTrack: "আজ নিয়ম মেনে চলুন",
    doseNotAdded: "ডোজ যোগ করা হয়নি",
    timePending: "সময় বাকি",
    ready: "প্রস্তুত",
    reminderTiming: (dose, time) => `${time}-এ ${dose}`,
    reminderSupport:
      "ড্যাশবোর্ডে ওষুধের রুটিন স্পষ্ট রাখতে একটি রিমাইন্ডার যোগ করুন।",
    openReminders: "রিমাইন্ডার খুলুন",
    open: "খুলুন",
    viewAll: "সব দেখুন",
    recentActivity: "সাম্প্রতিক কার্যকলাপ",
    prescriptionAnalyzed: "প্রেসক্রিপশন বিশ্লেষণ",
    medicinesOn: (count, date) => `${date}-এ ${count}টি ওষুধ`,
    symptomCheck: "লক্ষণ পরীক্ষা",
    startMessage:
      "শুরু করুন একটি প্রেসক্রিপশন স্ক্যান করে বা আপনার লক্ষণ পরীক্ষা করে।",
    intakeSaveError: "আপনার কেয়ার প্রোফাইল সেভ করা যায়নি।",
    intakeSaveSuccess: "কেয়ার তথ্য আপনার প্রোফাইলে সেভ হয়েছে।",
  },
};

export default function DashboardPageRefined() {
  const navigate = useNavigate();
  const { t, currentLanguage, displayLocale } = useLanguage();
  const { user, updateProfile } = useAuth();
  const { theme } = useTheme();
  const { getUpcomingReminders, prescriptions, symptoms, reminders } =
    useHealth();
  const copy = dashboardCopy[currentLanguage] || dashboardCopy.en;
  const [isProfileIntakeOpen, setIsProfileIntakeOpen] = useState(false);
  const [isSavingProfileIntake, setIsSavingProfileIntake] = useState(false);
  const isDark = theme === "dark";
  const heroMetricCardStyle = isDark
    ? {
        background:
          "linear-gradient(180deg, rgba(4, 21, 26, 0.48), rgba(4, 21, 26, 0.22))",
        borderColor: "rgba(167, 243, 208, 0.14)",
        boxShadow: "0 22px 38px -30px rgba(1, 12, 18, 0.58)",
      }
    : {
        background:
          "linear-gradient(180deg, rgba(255, 255, 255, 0.24), rgba(236, 253, 250, 0.1))",
        borderColor: "rgba(255, 255, 255, 0.22)",
        boxShadow: "0 22px 38px -30px rgba(8, 47, 73, 0.2)",
      };
  const heroSupportCardStyle = isDark
    ? {
        background:
          "linear-gradient(180deg, rgba(5, 24, 30, 0.62), rgba(4, 21, 26, 0.28))",
        borderColor: "rgba(167, 243, 208, 0.16)",
        boxShadow: "0 24px 42px -30px rgba(1, 12, 18, 0.62)",
      }
    : {
        background:
          "linear-gradient(180deg, rgba(255, 255, 255, 0.28), rgba(224, 242, 254, 0.14))",
        borderColor: "rgba(255, 255, 255, 0.24)",
        boxShadow: "0 24px 42px -30px rgba(8, 47, 73, 0.22)",
      };
  const heroSupportIconStyle = isDark
    ? {
        background: "rgba(255, 255, 255, 0.08)",
        borderColor: "rgba(167, 243, 208, 0.16)",
        boxShadow: "0 16px 28px -24px rgba(1, 12, 18, 0.48)",
      }
    : {
        background: "rgba(255, 255, 255, 0.2)",
        borderColor: "rgba(255, 255, 255, 0.24)",
        boxShadow: "0 16px 28px -24px rgba(8, 47, 73, 0.18)",
      };
  const heroTagStyle = isDark
    ? {
        background: "rgba(6, 35, 42, 0.68)",
        borderColor: "rgba(167, 243, 208, 0.14)",
        boxShadow: "0 18px 30px -24px rgba(1, 12, 18, 0.42)",
      }
    : {
        background: "rgba(255, 255, 255, 0.2)",
        borderColor: "rgba(255, 255, 255, 0.22)",
        boxShadow: "0 18px 30px -24px rgba(8, 47, 73, 0.16)",
      };
  const heroActionButtonStyle = isDark
    ? {
        background: "rgba(7, 36, 44, 0.72)",
        borderColor: "rgba(167, 243, 208, 0.16)",
        boxShadow: "0 18px 30px -24px rgba(1, 12, 18, 0.42)",
      }
    : {
        background: "rgba(255, 255, 255, 0.18)",
        borderColor: "rgba(255, 255, 255, 0.22)",
        boxShadow: "0 18px 30px -24px rgba(8, 47, 73, 0.16)",
      };

  const upcomingReminders = getUpcomingReminders();
  const activeReminderCount = reminders.filter((item) => item.isActive).length;
  const nextReminder = upcomingReminders[0];
  const careTags = [
    ...(user?.chronicConditions || []),
    ...(user?.allergies || []),
  ];
  const hasSavedCareIntake =
    Boolean(user?.preferences?.profileIntakeCompleted)
    || (user?.chronicConditions?.length || 0) > 0
    || (user?.allergies?.length || 0) > 0;
  const quickActions = [
    {
      icon: FileText,
      label: t("scan_prescription"),
      description: copy.actionDescriptions.prescription,
      path: "/prescription",
      iconStyle: {
        background:
          "linear-gradient(135deg, #0f766e 0%, #14b8a6 58%, #2dd4bf 100%)",
        boxShadow: "0 16px 30px -18px rgba(14, 165, 164, 0.82)",
      },
      glowStyle: {
        background:
          "radial-gradient(circle at 50% 0%, rgba(45, 212, 191, 0.2), transparent 62%)",
      },
    },
    {
      icon: Stethoscope,
      label: t("check_symptoms"),
      description: copy.actionDescriptions.symptoms,
      path: "/symptoms",
      iconStyle: {
        background:
          "linear-gradient(135deg, #0369a1 0%, #0ea5e9 56%, #38bdf8 100%)",
        boxShadow: "0 16px 30px -18px rgba(14, 165, 233, 0.78)",
      },
      glowStyle: {
        background:
          "radial-gradient(circle at 50% 0%, rgba(56, 189, 248, 0.2), transparent 62%)",
      },
    },
    {
      icon: Bell,
      label: t("view_reminders"),
      description: copy.actionDescriptions.reminders,
      path: "/reminders",
      iconStyle: {
        background:
          "linear-gradient(135deg, #d97706 0%, #f59e0b 54%, #fb923c 100%)",
        boxShadow: "0 16px 30px -18px rgba(245, 158, 11, 0.78)",
      },
      glowStyle: {
        background:
          "radial-gradient(circle at 50% 0%, rgba(251, 191, 36, 0.22), transparent 62%)",
      },
    },
    {
      icon: Heart,
      label: t("view_history"),
      description: copy.actionDescriptions.history,
      path: "/health-memory",
      iconStyle: {
        background:
          "linear-gradient(135deg, #0891b2 0%, #14b8a6 56%, #2dd4bf 100%)",
        boxShadow: "0 16px 30px -18px rgba(8, 145, 178, 0.76)",
      },
      glowStyle: {
        background:
          "radial-gradient(circle at 50% 0%, rgba(34, 211, 238, 0.2), transparent 62%)",
      },
    },
  ];

  const stats = [
    {
      icon: FileText,
      value: prescriptions.length,
      label: copy.stats.prescriptions,
      badgeClass: "icon-badge",
    },
    {
      icon: Activity,
      value: symptoms.length,
      label: copy.stats.checks,
      badgeClass: "icon-badge-sky",
    },
    {
      icon: Bell,
      value: activeReminderCount,
      label: copy.stats.activeReminders,
      badgeClass: "icon-badge-accent",
    },
    {
      icon: Heart,
      value: careTags.length,
      label: copy.stats.careTags,
      badgeClass: "icon-badge",
    },
  ];

  const heroHighlights = [
    { value: activeReminderCount, label: copy.highlights.activeReminders },
    { value: prescriptions.length + symptoms.length, label: copy.highlights.careRecords },
    {
      value: careTags.length > 0 ? careTags.length : copy.ready,
      label:
        careTags.length > 0
          ? copy.highlights.healthTags
          : copy.highlights.profileStatus,
    },
  ];

  const formatDate = (dateString) =>
    new Intl.DateTimeFormat(displayLocale, {
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(new Date(dateString));

  const greeting = (() => {
    const hour = new Date().getHours();
    if (hour < 12) return copy.greetings.morning;
    if (hour < 17) return copy.greetings.afternoon;
    return copy.greetings.evening;
  })();

  useEffect(() => {
    setIsProfileIntakeOpen(Boolean(user) && !hasSavedCareIntake);
  }, [hasSavedCareIntake, user]);

  const handleProfileIntakeSave = async ({
    age,
    gender,
    chronicConditions,
    allergies,
  }) => {
    setIsSavingProfileIntake(true);

    try {
      const result = await updateProfile({
        age,
        gender,
        chronicConditions,
        allergies,
        profileIntakeCompleted: true,
      });

      if (result?.success === false) {
        toast.error(result.message || copy.intakeSaveError);
        return;
      }

      toast.success(copy.intakeSaveSuccess);
      setIsProfileIntakeOpen(false);
    } finally {
      setIsSavingProfileIntake(false);
    }
  };

  return (
    <div className="w-full space-y-6 pb-4">
      <FirstLoginHealthIntakeModal
        open={isProfileIntakeOpen}
        initialAge={user?.age || ""}
        initialGender={user?.gender || ""}
        initialConditions={user?.chronicConditions || []}
        initialAllergies={user?.allergies || []}
        onSave={handleProfileIntakeSave}
        saving={isSavingProfileIntake}
      />

      <motion.section
        className="surface-hero grid gap-5 px-5 py-6 text-white sm:px-6 sm:py-7 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,22rem)] lg:items-start lg:gap-5"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="relative z-10 max-w-3xl">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-white/72">{greeting}</p>
              <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
                {user?.name?.split(" ")[0] || t("welcome")}
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-6 text-white/84 sm:text-base">
                {copy.heroDescription}
              </p>
            </div>
            <div className="flex h-14 w-14 items-center justify-center rounded-[1.4rem] border border-white/18 bg-white/12 backdrop-blur-sm">
              <Heart className="h-7 w-7 text-white" />
            </div>
          </div>

          {(user?.chronicConditions?.length > 0 ||
            user?.allergies?.length > 0) && (
            <div className="mt-5 flex flex-wrap gap-2">
              {user?.chronicConditions?.map((condition) => (
                <span
                  key={condition}
                  className="rounded-full border border-white/18 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm"
                  style={heroTagStyle}
                >
                  {condition}
                </span>
              ))}
              {user?.allergies?.map((allergy) => (
                <span
                  key={allergy}
                  className="rounded-full border border-white/18 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm"
                  style={heroTagStyle}
                >
                  {allergy}
                </span>
              ))}
            </div>
          )}

          <div className="mt-5 grid gap-3 sm:grid-cols-3 lg:max-w-2xl">
            {heroHighlights.map((item) => (
              <div
                key={item.label}
                className="rounded-[1.5rem] border border-white/16 bg-white/10 p-4 backdrop-blur-sm"
                style={heroMetricCardStyle}
              >
                <p className="text-2xl font-bold text-white">{item.value}</p>
                <p className="mt-1 text-sm text-white/74">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 w-full lg:max-w-sm lg:justify-self-end">
          <div
            className="rounded-[1.65rem] border border-white/16 bg-white/10 p-4 backdrop-blur-sm sm:p-5"
            style={heroSupportCardStyle}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/70">
                  {copy.nextReminder}
                </p>
                <h2 className="mt-2 text-lg font-semibold text-white sm:text-xl">
                  {nextReminder?.medicineName || copy.stayOnTrack}
                </h2>
              </div>
              <div
                className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/18 bg-white/12"
                style={heroSupportIconStyle}
              >
                <Clock size={18} className="text-white" />
              </div>
            </div>
              <p className="mt-3 text-sm leading-6 text-white/80">
              {nextReminder
                ? copy.reminderTiming(
                  nextReminder.dosage || copy.doseNotAdded,
                  nextReminder.times?.[0] || copy.timePending,
                )
                : copy.reminderSupport}
            </p>
            <button
              type="button"
              onClick={() => navigate("/reminders")}
              className="mt-4 inline-flex items-center gap-1 rounded-full border border-white/18 bg-white/12 px-3.5 py-2 text-sm font-semibold text-white transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:bg-white/18 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/35"
              style={heroActionButtonStyle}
            >
              {copy.openReminders}
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </motion.section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {quickActions.map((action) => (
          <motion.button
            type="button"
            key={action.path}
            onClick={() => navigate(action.path)}
            className="group surface-card relative flex min-h-[11rem] flex-col items-start justify-between overflow-hidden p-5 text-left transition-all duration-300 ease-in-out hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/25"
            initial={false}
            whileHover={{ y: -4, scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
          >
            <div
              className="pointer-events-none absolute inset-0 opacity-60 transition-opacity duration-300 ease-in-out group-hover:opacity-100"
              style={action.glowStyle}
            />
            <div className="relative z-10">
              <div
                className="flex h-12 w-12 items-center justify-center rounded-2xl transition-all duration-300 ease-in-out group-hover:scale-[1.04] group-hover:shadow-lg"
                style={action.iconStyle}
              >
                <action.icon
                  className="h-6 w-6 text-white"
                  strokeWidth={2.2}
                />
              </div>
              <h3
                className="mt-4 text-base font-semibold"
                style={{ color: isDark ? "#e7f6f1" : "#12323b" }}
              >
                {action.label}
              </h3>
              <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">
                {action.description}
              </p>
            </div>

            <div className="relative z-10 inline-flex items-center gap-1 text-sm font-semibold text-teal-700 dark:text-teal-300">
              {copy.open}
              <ChevronRight
                size={16}
                className="transition-transform duration-300 ease-in-out group-hover:translate-x-0.5"
              />
            </div>
          </motion.button>
        ))}
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            className="surface-panel p-5"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12 + index * 0.06 }}
          >
            <div
              className={`mb-4 flex h-11 w-11 items-center justify-center rounded-2xl ${stat.badgeClass}`}
            >
              <stat.icon size={18} />
            </div>
            <div className="text-3xl font-bold text-[var(--text-primary)]">
              {stat.value}
            </div>
            <div className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
              {stat.label}
            </div>
          </motion.div>
        ))}
      </section>

      <div className="grid gap-6 xl:grid-cols-[0.92fr_1.08fr]">
      <motion.section
        className="surface-card p-5 sm:p-6"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.22 }}
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="section-title flex items-center gap-2">
            <Clock size={18} className="text-amber-500" />
            {t("upcoming_reminders")}
          </h2>
          <button
            onClick={() => navigate("/reminders")}
            className="flex items-center gap-1 rounded-lg px-2 py-1 text-sm font-semibold text-teal-700 transition-all duration-300 ease-in-out hover:bg-[var(--surface-highlight)] hover:text-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/25 dark:text-teal-300 dark:hover:text-teal-200"
          >
            {copy.viewAll}
            <ChevronRight size={16} />
          </button>
        </div>

        {upcomingReminders.length > 0 ? (
          <div className="space-y-3">
            {upcomingReminders.slice(0, 3).map((reminder) => (
              <div
                key={reminder.id}
                className="surface-panel flex items-center gap-3 p-4 transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="icon-badge-accent h-10 w-10 rounded-xl">
                  <Bell size={18} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                    {reminder.medicineName}
                  </p>
                  <p className="text-sm text-[var(--text-secondary)]">
                    {copy.reminderTiming(
                      reminder.dosage || copy.doseNotAdded,
                      reminder.times?.[0] || copy.timePending,
                    )}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="surface-panel px-5 py-6 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--surface-highlight)]">
              <Bell size={20} className="text-[var(--text-tertiary)]" />
            </div>
            <p className="text-sm font-semibold text-[var(--text-primary)]">
              {t("no_reminders")}
            </p>
            <button
              onClick={() => navigate("/reminders")}
              className="mt-3 rounded-lg px-2 py-1 text-sm font-semibold text-teal-700 transition-all duration-300 ease-in-out hover:bg-[var(--surface-highlight)] hover:text-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/25 dark:text-teal-300 dark:hover:text-teal-200"
            >
              + {t("add_reminder")}
            </button>
          </div>
        )}
      </motion.section>

      <motion.section
        className="surface-card p-5 sm:p-6"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.28 }}
      >
        <div className="mb-4 flex items-center gap-2">
          <Activity size={18} className="text-sky-500" />
          <h2 className="section-title">{copy.recentActivity}</h2>
        </div>

        {prescriptions.length > 0 || symptoms.length > 0 ? (
          <div className="space-y-3">
            {prescriptions.slice(0, 2).map((item) => (
              <button
                key={item.id}
                onClick={() => navigate("/prescription")}
                className="surface-panel flex w-full items-center gap-3 p-4 text-left transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/20"
              >
                <div className="icon-badge h-10 w-10 rounded-xl">
                  <FileText size={18} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                    {copy.prescriptionAnalyzed}
                  </p>
                  <p className="text-sm text-[var(--text-secondary)]">
                    {copy.medicinesOn(
                      item.medicines?.length || 0,
                      formatDate(item.date),
                    )}
                  </p>
                </div>
                <ChevronRight size={16} className="text-[var(--text-tertiary)]" />
              </button>
            ))}

            {symptoms.slice(0, 2).map((item) => (
              <button
                key={item.id}
                onClick={() => navigate("/symptoms")}
                className="surface-panel flex w-full items-center gap-3 p-4 text-left transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/20"
              >
                <div className="icon-badge-sky h-10 w-10 rounded-xl">
                  <Stethoscope size={18} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                    {copy.symptomCheck}
                  </p>
                  <p className="text-sm text-[var(--text-secondary)]">
                    {item.symptoms?.substring(0, 84)}
                    {item.symptoms?.length > 84 ? "..." : ""}
                  </p>
                </div>
                <ChevronRight size={16} className="text-[var(--text-tertiary)]" />
              </button>
            ))}
          </div>
        ) : (
          <div className="surface-panel px-5 py-6 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--surface-highlight)]">
              <Shield size={20} className="text-[var(--text-tertiary)]" />
            </div>
            <p className="text-sm font-semibold text-[var(--text-primary)]">
              {t("no_history")}
            </p>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              {copy.startMessage}
            </p>
          </div>
        )}
      </motion.section>
      </div>
    </div>
  );
}
