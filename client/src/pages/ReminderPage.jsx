import { useEffect, useState } from "react";
import {
  Plus,
  Clock,
  Pill,
  Trash2,
  X,
  Check,
  Bell,
} from "lucide-react";
import toast from "react-hot-toast";
import { useLanguage } from "../context/LanguageContext";
import { useHealth } from "../context/HealthContext";

const DEFAULT_TIMES_BY_FREQUENCY = {
  once_daily: ["09:00"],
  twice_daily: ["09:00", "21:00"],
  thrice_daily: ["08:00", "14:00", "20:00"],
  custom: ["06:00", "10:00", "14:00", "18:00"],
};

function createInitialFormData() {
  return {
    medicineName: "",
    dosage: "",
    frequency: "once_daily",
    times: [...DEFAULT_TIMES_BY_FREQUENCY.once_daily],
    instructions: "",
  };
}

function toMinutes(time) {
  if (!time || !time.includes(":")) {
    return null;
  }

  const [hours, minutes] = time.split(":").map(Number);

  if (Number.isNaN(hours) || Number.isNaN(minutes)) {
    return null;
  }

  return hours * 60 + minutes;
}

function toTimeString(totalMinutes) {
  const normalizedMinutes = ((totalMinutes % 1440) + 1440) % 1440;
  const hours = String(Math.floor(normalizedMinutes / 60)).padStart(2, "0");
  const minutes = String(normalizedMinutes % 60).padStart(2, "0");

  return `${hours}:${minutes}`;
}

function getSuggestedNextTime(times) {
  const sortedTimes = times
    .map(toMinutes)
    .filter((time) => time !== null)
    .sort((firstTime, secondTime) => firstTime - secondTime);

  if (!sortedTimes.length) {
    return "09:00";
  }

  return toTimeString(sortedTimes[sortedTimes.length - 1] + 240);
}

function normalizeReminderTimes(times) {
  return Array.from(
    new Set(
      times.map((time) => String(time || "").trim()).filter(Boolean),
    ),
  ).sort((firstTime, secondTime) => {
    const firstMinutes = toMinutes(firstTime) ?? 0;
    const secondMinutes = toMinutes(secondTime) ?? 0;

    return firstMinutes - secondMinutes;
  });
}

const reminderCopy = {
  en: {
    subtitle: "Never miss your medicine",
    medicineRequired: "Please enter medicine name",
    reminderAdded: "Reminder added!",
    addFailed: "Failed to add reminder",
    reminderDeleted: "Reminder deleted",
    deleteFailed: "Failed to delete reminder",
    updateFailed: "Failed to update reminder",
    emptyDescription: "Add a reminder to never miss your medicine",
    instructionsLabel: "Instructions (optional)",
    instructionsPlaceholder: "e.g., Take after food",
    medicinePlaceholder: "e.g., Paracetamol 500mg",
    dosagePlaceholder: "e.g., 1 tablet",
  },
  hi: {
    subtitle: "अपनी दवा लेना कभी न भूलें",
    medicineRequired: "कृपया दवा का नाम दर्ज करें",
    reminderAdded: "रिमाइंडर जोड़ दिया गया!",
    addFailed: "रिमाइंडर जोड़ना विफल रहा",
    reminderDeleted: "रिमाइंडर हटा दिया गया",
    deleteFailed: "रिमाइंडर हटाना विफल रहा",
    updateFailed: "रिमाइंडर अपडेट करना विफल रहा",
    emptyDescription: "अपनी दवा कभी न भूलें, इसके लिए एक रिमाइंडर जोड़ें",
    instructionsLabel: "निर्देश (वैकल्पिक)",
    instructionsPlaceholder: "जैसे: खाना खाने के बाद लें",
    medicinePlaceholder: "जैसे: Paracetamol 500mg",
    dosagePlaceholder: "जैसे: 1 टैबलेट",
  },
  bn: {
    subtitle: "ওষুধ খেতে আর ভুলবেন না",
    medicineRequired: "দয়া করে ওষুধের নাম লিখুন",
    reminderAdded: "রিমাইন্ডার যোগ করা হয়েছে!",
    addFailed: "রিমাইন্ডার যোগ করা যায়নি",
    reminderDeleted: "রিমাইন্ডার মুছে ফেলা হয়েছে",
    deleteFailed: "রিমাইন্ডার মুছতে ব্যর্থ হয়েছে",
    updateFailed: "রিমাইন্ডার আপডেট করা যায়নি",
    emptyDescription: "ওষুধ খেতে ভুল না করতে একটি রিমাইন্ডার যোগ করুন",
    instructionsLabel: "নির্দেশনা (ঐচ্ছিক)",
    instructionsPlaceholder: "যেমন: খাবারের পরে নিন",
    medicinePlaceholder: "যেমন: Paracetamol 500mg",
    dosagePlaceholder: "যেমন: 1 ট্যাবলেট",
  },
};

export default function ReminderPage() {
  const { t, currentLanguage, displayLocale } = useLanguage();
  const { reminders, addReminder, toggleReminder, deleteReminder } =
    useHealth();
  const copy = reminderCopy[currentLanguage] || reminderCopy.en;

  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState(createInitialFormData);

  useEffect(() => {
    if (!showModal || typeof document === "undefined") {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [showModal]);

  const frequencyOptions = [
    { value: "once_daily", label: t("daily"), times: 1, icon: "1x" },
    { value: "twice_daily", label: t("twice_daily"), times: 2, icon: "2x" },
    { value: "thrice_daily", label: t("thrice_daily"), times: 3, icon: "3x" },
    { value: "custom", label: t("custom_frequency"), times: 4, icon: "4+" },
  ];

  const handleFrequencyChange = (value) => {
    setFormData((previousFormData) => {
      if (value === "custom") {
        const nextCustomTimes =
          previousFormData.frequency === "custom"
            ? previousFormData.times
            : previousFormData.times.length > 3
              ? previousFormData.times
              : [...DEFAULT_TIMES_BY_FREQUENCY.custom];

        return {
          ...previousFormData,
          frequency: value,
          times: nextCustomTimes,
        };
      }

      return {
        ...previousFormData,
        frequency: value,
        times: [...DEFAULT_TIMES_BY_FREQUENCY[value]],
      };
    });
  };

  const handleTimeChange = (index, value) => {
    setFormData((previousFormData) => {
      const nextTimes = [...previousFormData.times];
      nextTimes[index] = value;

      return {
        ...previousFormData,
        times: nextTimes,
      };
    });
  };

  const handleAddTimeSlot = () => {
    setFormData((previousFormData) => ({
      ...previousFormData,
      times: [
        ...previousFormData.times,
        getSuggestedNextTime(previousFormData.times),
      ],
    }));
  };

  const handleRemoveTimeSlot = (index) => {
    setFormData((previousFormData) => {
      if (previousFormData.times.length === 1) {
        return previousFormData;
      }

      return {
        ...previousFormData,
        times: previousFormData.times.filter((_, timeIndex) => timeIndex !== index),
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.medicineName.trim()) {
      toast.error(copy.medicineRequired);
      return;
    }

    const normalizedTimes = normalizeReminderTimes(formData.times);

    if (!normalizedTimes.length) {
      toast.error(t("reminder_times_required"));
      return;
    }

    try {
      await addReminder({
        ...formData,
        medicineName: formData.medicineName.trim(),
        dosage: formData.dosage.trim(),
        instructions: formData.instructions.trim(),
        times: normalizedTimes,
      });
      toast.success(copy.reminderAdded);
      setShowModal(false);
      setFormData(createInitialFormData());
    } catch (error) {
      toast.error(error.response?.data?.message || copy.addFailed);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteReminder(id);
      toast.success(copy.reminderDeleted);
    } catch (error) {
      toast.error(error.response?.data?.message || copy.deleteFailed);
    }
  };

  const formatTime = (time) => {
    const [hours, minutes] = time.split(":");
    const previewDate = new Date();
    previewDate.setHours(Number.parseInt(hours, 10), Number.parseInt(minutes, 10), 0, 0);

    return new Intl.DateTimeFormat(displayLocale, {
      hour: "numeric",
      minute: "2-digit",
    }).format(previewDate);
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      {/* Header */}
      <div className="section-entrance-soft flex items-center justify-between gap-4 pt-2">
        <div className="flex items-center gap-3">
          <div className="icon-badge-accent h-12 w-12 rounded-2xl">
            <Bell size={24} className="text-white" />
          </div>
          <div>
            <h1 className="page-title">{t("reminders")}</h1>
            <p className="page-subtitle">{copy.subtitle}</p>
          </div>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-teal-700 via-teal-500 to-sky-500 px-4 py-3 text-sm font-semibold text-white shadow-[0_18px_34px_-18px_rgba(14,165,164,0.52)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_40px_-18px_rgba(14,165,164,0.58)]"
        >
          <Plus size={18} />
          {t("add_reminder")}
        </button>
      </div>

      {/* Reminder List */}
      <div className="space-y-3">
        {reminders.length > 0 ? (
          reminders.map((reminder) => (
            <div
              key={reminder.id}
              className={`section-entrance surface-card p-4 ${
                !reminder.isActive ? "opacity-70" : ""
              }`}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${
                    reminder.isActive ? "icon-badge-accent" : "surface-panel text-[var(--text-tertiary)]"
                  }`}
                >
                  <Pill size={22} className="text-white" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-semibold text-[var(--text-primary)]">
                      {reminder.medicineName}
                    </h3>
                    <div className="flex items-center gap-2">
                      {/* Toggle Switch */}
                      <button
                        onClick={async () => {
                          try {
                            await toggleReminder(reminder.id);
                          } catch (error) {
                            toast.error(
                              error.response?.data?.message
                              || copy.updateFailed,
                            );
                          }
                        }}
                        className={`relative h-7 w-12 rounded-full transition-all duration-300 ${
                          reminder.isActive
                            ? "bg-gradient-to-r from-teal-700 to-sky-500 shadow-[0_12px_24px_-16px_rgba(14,165,164,0.6)]"
                            : "bg-[var(--surface-highlight)]"
                        }`}
                      >
                        <div
                          className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-all ${
                            reminder.isActive ? "left-6" : "left-1"
                          }`}
                        >
                          {reminder.isActive && (
                            <Check
                              size={12}
                              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-teal-700"
                            />
                          )}
                        </div>
                      </button>
                      {/* Delete Button */}
                      <button
                        onClick={() => handleDelete(reminder.id)}
                        className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--surface-muted)] text-[var(--text-tertiary)] transition-all duration-300 hover:-translate-y-0.5 hover:border-red-300/40 hover:bg-[var(--status-danger-surface)] hover:text-[var(--status-danger-text)]"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>

                  {reminder.dosage && (
                    <p className="mt-1 text-sm text-[var(--text-secondary)]">{reminder.dosage}</p>
                  )}

                  <div className="flex flex-wrap gap-2 mt-2">
                    {reminder.times?.map((time, i) => (
                      <span key={i} className="chip-accent">
                        <Clock size={12} className="text-[inherit]" />
                        {formatTime(time)}
                      </span>
                    ))}
                  </div>

                  {reminder.instructions && (
                    <p className="surface-panel mt-2 rounded-xl px-3 py-2 text-xs italic text-[var(--text-secondary)]">
                      "{reminder.instructions}"
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="empty-state section-entrance">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--surface-highlight)]">
              <Bell size={32} className="text-[var(--text-tertiary)]" />
            </div>
            <p className="font-semibold text-[var(--text-primary)]">{t("no_reminders")}</p>
            <p className="mb-4 mt-1 text-sm text-[var(--text-tertiary)]">
              {copy.emptyDescription}
            </p>
            <button
              onClick={() => setShowModal(true)}
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-teal-700 via-teal-500 to-sky-500 px-5 py-3 text-sm font-semibold text-white shadow-[0_18px_34px_-18px_rgba(14,165,164,0.52)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_40px_-18px_rgba(14,165,164,0.58)]"
            >
              <Plus size={18} />
              {t("add_reminder")}
            </button>
          </div>
        )}
      </div>

      {/* Add Reminder Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/45 p-2 backdrop-blur-md sm:p-4 md:items-center">
          <div className="modal-sheet section-entrance max-h-[calc(100dvh-1rem)] w-full max-w-md overflow-y-auto pb-[calc(1.25rem+var(--safe-area-bottom))] sm:max-h-[90vh]">
            {/* Modal Header */}
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <div className="icon-badge-accent h-10 w-10 rounded-xl">
                  <Pill size={18} className="text-white" />
                </div>
                <h2 className="section-title">{t("add_reminder")}</h2>
              </div>
              <button
                onClick={() => setShowModal(false)}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-color)] bg-[var(--surface-muted)] text-[var(--text-tertiary)] transition-all duration-300 hover:bg-[var(--surface-highlight)] hover:text-[var(--text-primary)]"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Medicine Name */}
              <div>
                <label className="mb-1.5 block text-sm font-medium text-[var(--text-primary)]">
                  {t("medicine_name")} <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.medicineName}
                  onChange={(e) =>
                    setFormData({ ...formData, medicineName: e.target.value })
                  }
                  placeholder={copy.medicinePlaceholder}
                  required
                  className="w-full text-sm"
                />
              </div>

              {/* Dosage */}
              <div>
                <label className="mb-1.5 block text-sm font-medium text-[var(--text-primary)]">
                  {t("dosage")}
                </label>
                <input
                  type="text"
                  value={formData.dosage}
                  onChange={(e) =>
                    setFormData({ ...formData, dosage: e.target.value })
                  }
                  placeholder={copy.dosagePlaceholder}
                  className="w-full text-sm"
                />
              </div>

              {/* Frequency */}
              <div>
                <label className="mb-2 block text-sm font-medium text-[var(--text-primary)]">
                  {t("frequency")}
                </label>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {frequencyOptions.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => handleFrequencyChange(option.value)}
                      className={`rounded-xl border px-3 py-3 transition-all duration-300 ${
                        formData.frequency === option.value
                          ? "border-teal-300/40 bg-[var(--surface-highlight)] text-[var(--brand-strong)] shadow-[0_16px_28px_-24px_rgba(14,165,164,0.32)]"
                          : "border-[var(--border-color)] bg-[var(--surface-muted)] text-[var(--text-secondary)] hover:border-teal-300/30 hover:bg-[var(--surface-highlight)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      <div className="text-lg font-bold">{option.icon}</div>
                      <div className="text-xs mt-0.5">{option.label}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Times */}
              <div>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <label className="block text-sm font-medium text-[var(--text-primary)]">
                    {t("time")}
                  </label>
                  {formData.frequency === "custom" && (
                    <button
                      type="button"
                      onClick={handleAddTimeSlot}
                      className="inline-flex items-center gap-1 rounded-xl border border-teal-300/30 bg-[var(--surface-highlight)] px-3 py-2 text-xs font-semibold text-[var(--brand-strong)] transition-all duration-300 hover:-translate-y-0.5 hover:border-teal-300/40"
                    >
                      <Plus size={14} />
                      {t("add_time")}
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {formData.times.map((time, index) => (
                    <div key={`${formData.frequency}-${index}`} className="flex items-center gap-2">
                      <div className="relative flex-1">
                        <Clock
                          size={14}
                          className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)]"
                        />
                        <input
                          type="time"
                          value={time}
                          onChange={(e) => handleTimeChange(index, e.target.value)}
                          className="w-full pl-10 pr-3 text-center text-sm font-medium"
                        />
                      </div>
                      {formData.frequency === "custom" && formData.times.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveTimeSlot(index)}
                          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[var(--border-color)] bg-[var(--surface-muted)] text-[var(--text-tertiary)] transition-all duration-300 hover:border-red-300/40 hover:bg-[var(--status-danger-surface)] hover:text-[var(--status-danger-text)]"
                          aria-label={`${t("remove_time")} ${index + 1}`}
                        >
                          <X size={16} />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Instructions */}
              <div>
                <label className="mb-1.5 block text-sm font-medium text-[var(--text-primary)]">
                  {copy.instructionsLabel}
                </label>
                <input
                  type="text"
                  value={formData.instructions}
                  onChange={(e) =>
                    setFormData({ ...formData, instructions: e.target.value })
                  }
                  placeholder={copy.instructionsPlaceholder}
                  className="w-full text-sm"
                />
              </div>

              {/* Buttons */}
              <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 rounded-2xl border border-[var(--border-color)] bg-[var(--surface-elevated)] px-4 py-3 text-sm font-semibold text-[var(--text-primary)] transition-all duration-300 hover:bg-[var(--surface-highlight)]"
                >
                  {t("cancel")}
                </button>
                <button
                  type="submit"
                  className="flex-1 rounded-2xl bg-gradient-to-r from-teal-700 via-teal-500 to-sky-500 px-4 py-3 text-sm font-semibold text-white shadow-[0_18px_32px_-18px_rgba(14,165,164,0.48)] transition-all duration-300 hover:-translate-y-0.5"
                >
                  {t("save")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
