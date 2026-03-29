import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FileText,
  Stethoscope,
  Bell,
  Heart,
  Clock,
  ChevronRight,
  Activity,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { useAuth } from "../context/AuthContext";
import { useHealth } from "../context/HealthContext";

export default function DashboardPage() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { user } = useAuth();
  const { getUpcomingReminders, prescriptions, symptoms, reminders } =
    useHealth();

  const upcomingReminders = getUpcomingReminders();

  const quickActions = [
    {
      icon: FileText,
      label: t("scan_prescription"),
      path: "/prescription",
      color: "from-teal-700 to-teal-500",
    },
    {
      icon: Stethoscope,
      label: t("check_symptoms"),
      path: "/symptoms",
      color: "from-sky-600 to-sky-400",
    },
    {
      icon: Bell,
      label: t("view_reminders"),
      path: "/reminders",
      color: "from-amber-500 to-orange-400",
    },
    {
      icon: Heart,
      label: t("view_history"),
      path: "/health-memory",
      color: "from-cyan-600 to-teal-500",
    },
  ];

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 17) return "Good Afternoon";
    return "Good Evening";
  };

  return (
    <div className="space-y-6 max-w-lg mx-auto">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center pt-4 pb-2"
      >
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-teal-50 to-sky-50 dark:from-teal-500/14 dark:to-sky-500/14 flex items-center justify-center mx-auto mb-3 border border-white/60 dark:border-[#2e5561]/30 shadow-sm">
          <Heart className="w-7 h-7 text-teal-700 dark:text-teal-300" />
        </div>
        <p className="text-[var(--text-secondary)] text-sm">{getGreeting()}</p>
        <h2 className="font-bold text-xl text-[var(--text-primary)]">
          {user?.name?.split(" ")[0] || "Welcome"}!
        </h2>
        <p className="text-[var(--text-secondary)] text-sm mt-1">How can we help you today?</p>

        {/* Health badges */}
        {(user?.chronicConditions?.length > 0 || user?.allergies?.length > 0) && (
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {user?.chronicConditions?.map((condition, i) => (
              <span
                key={i}
                className="px-3 py-1 bg-teal-50 dark:bg-teal-500/12 text-teal-700 dark:text-teal-300 rounded-full text-xs font-medium border border-teal-200/80 dark:border-teal-400/20"
              >
                {condition}
              </span>
            ))}
            {user?.allergies?.map((allergy, i) => (
              <span
                key={i}
                className="px-3 py-1 bg-red-50 dark:bg-red-950/30 text-red-700 dark:text-red-300 rounded-full text-xs font-medium border border-red-200 dark:border-red-900/50"
              >
                ⚠️ {allergy}
              </span>
            ))}
          </div>
        )}
      </motion.div>

      {/* Quick Actions Grid */}
      <div className="grid grid-cols-2 gap-3">
        {quickActions.map((action, i) => (
          <motion.div
            key={action.path}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
          >
            <button
              onClick={() => navigate(action.path)}
              className="w-full h-28 flex flex-col items-center justify-center gap-3 rounded-3xl border border-white/55 dark:border-[#2e5561]/35 bg-white/78 dark:bg-[#0d222c]/84 hover:bg-white dark:hover:bg-[#12313d] hover:-translate-y-1 transition-all backdrop-blur-xl shadow-[0_18px_40px_-28px_rgba(15,23,42,0.26)]"
            >
              <div className={`w-12 h-12 bg-gradient-to-br ${action.color} rounded-2xl flex items-center justify-center shadow-[0_16px_30px_-18px_rgba(14,165,164,0.8)]`}>
                <action.icon className="w-6 h-6 text-white" />
              </div>
              <span className="text-sm font-semibold text-[var(--text-primary)]">{action.label}</span>
            </button>
          </motion.div>
        ))}
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { icon: FileText, value: prescriptions.length, label: "Prescriptions", color: "text-teal-700 dark:text-teal-300", bg: "bg-teal-50 dark:bg-teal-500/12" },
          { icon: Activity, value: symptoms.length, label: "Checks", color: "text-sky-700 dark:text-sky-300", bg: "bg-sky-50 dark:bg-sky-500/12" },
          { icon: Bell, value: reminders.filter((r) => r.isActive).length, label: "Reminders", color: "text-amber-700 dark:text-amber-300", bg: "bg-amber-50 dark:bg-amber-500/12" },
        ].map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + index * 0.1 }}
            className="bg-white/78 dark:bg-[#0d222c]/84 rounded-3xl p-4 text-center border border-white/55 dark:border-[#2e5561]/35 backdrop-blur-xl"
          >
            <div className={`w-10 h-10 mx-auto mb-2 rounded-2xl ${stat.bg} flex items-center justify-center`}>
              <stat.icon size={18} className={stat.color} />
            </div>
            <div className="text-2xl font-bold text-[var(--text-primary)]">{stat.value}</div>
            <div className="text-xs text-[var(--text-secondary)]">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Upcoming Reminders */}
      <motion.div
        className="bg-white/78 dark:bg-[#0d222c]/84 rounded-3xl p-5 border border-white/55 dark:border-[#2e5561]/35 backdrop-blur-xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-[var(--text-primary)] flex items-center gap-2">
            <Clock size={18} className="text-amber-500" />
            {t("upcoming_reminders")}
          </h2>
          <button
            onClick={() => navigate("/reminders")}
            className="text-teal-700 dark:text-teal-300 text-sm font-medium flex items-center gap-1"
          >
            View All
            <ChevronRight size={16} />
          </button>
        </div>

        {upcomingReminders.length > 0 ? (
          <div className="space-y-3">
            {upcomingReminders.slice(0, 3).map((reminder) => (
              <div
                key={reminder.id}
                className="flex items-center gap-3 p-3 bg-amber-50/92 dark:bg-amber-500/10 rounded-2xl border border-amber-100/90 dark:border-amber-400/18"
              >
                <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-400 rounded-xl flex items-center justify-center">
                  <Bell size={18} className="text-white" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-[var(--text-primary)] text-sm">
                    {reminder.medicineName}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {reminder.dosage} at <span className="text-amber-700 dark:text-amber-300 font-medium">{reminder.times?.[0]}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-6">
            <div className="w-12 h-12 bg-slate-100 dark:bg-[#12313d] rounded-full mx-auto mb-2 flex items-center justify-center">
              <Bell size={20} className="text-[var(--text-tertiary)]" />
            </div>
            <p className="text-[var(--text-secondary)] text-sm">{t("no_reminders")}</p>
            <button
              onClick={() => navigate("/reminders")}
              className="mt-2 text-teal-700 dark:text-teal-300 text-sm font-medium"
            >
              + Add Reminder
            </button>
          </div>
        )}
      </motion.div>

      {/* Recent Activity */}
      <motion.div
        className="bg-white/78 dark:bg-[#0d222c]/84 rounded-3xl p-5 border border-white/55 dark:border-[#2e5561]/35 backdrop-blur-xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <h2 className="font-bold text-[var(--text-primary)] mb-4 flex items-center gap-2">
          <Activity size={18} className="text-sky-500" />
          Recent Activity
        </h2>

        {prescriptions.length > 0 || symptoms.length > 0 ? (
          <div className="space-y-3">
            {prescriptions.slice(0, 2).map((rx) => (
              <div
                key={rx.id}
                className="flex items-center gap-3 p-3 bg-teal-50/92 dark:bg-teal-500/10 rounded-2xl border border-teal-100/90 dark:border-teal-400/18 cursor-pointer"
                onClick={() => navigate("/prescription")}
              >
                <div className="w-10 h-10 bg-gradient-to-br from-teal-700 to-teal-500 rounded-xl flex items-center justify-center">
                  <FileText size={18} className="text-white" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-[var(--text-primary)] text-sm">Prescription Analyzed</p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {rx.medicines?.length || 0} medicines on {new Date(rx.date).toLocaleDateString()}
                  </p>
                </div>
                <ChevronRight size={16} className="text-[var(--text-tertiary)]" />
              </div>
            ))}
            {symptoms.slice(0, 2).map((s) => (
              <div
                key={s.id}
                className="flex items-center gap-3 p-3 bg-sky-50/92 dark:bg-sky-500/10 rounded-2xl border border-sky-100/90 dark:border-sky-400/18 cursor-pointer"
                onClick={() => navigate("/symptoms")}
              >
                <div className="w-10 h-10 bg-gradient-to-br from-sky-600 to-sky-400 rounded-xl flex items-center justify-center">
                  <Stethoscope size={18} className="text-white" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-[var(--text-primary)] text-sm">Symptom Check</p>
                  <p className="text-xs text-[var(--text-secondary)]">{s.symptoms?.substring(0, 25)}...</p>
                </div>
                <ChevronRight size={16} className="text-[var(--text-tertiary)]" />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-6">
            <div className="w-12 h-12 bg-slate-100 dark:bg-[#12313d] rounded-full mx-auto mb-2 flex items-center justify-center">
              <Activity size={20} className="text-[var(--text-tertiary)]" />
            </div>
            <p className="text-[var(--text-secondary)] text-sm">{t("no_history")}</p>
            <p className="text-xs text-[var(--text-tertiary)] mt-1">Start by scanning a prescription</p>
          </div>
        )}
      </motion.div>

      {/* Disclaimer */}
      <div className="bg-amber-50/88 dark:bg-amber-500/10 border border-amber-200/80 dark:border-amber-400/20 rounded-2xl p-4 backdrop-blur-xl">
        <p className="text-sm text-amber-700 dark:text-amber-300">{t("disclaimer_text")}</p>
      </div>
    </div>
  );
}
