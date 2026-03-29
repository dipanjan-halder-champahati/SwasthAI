import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { prescriptionAPI, reminderAPI, symptomAPI } from "../services/api";
import { useAuth } from "./AuthContext";

const HealthContext = createContext();

function upsertById(items, nextItem) {
  if (!nextItem?.id) {
    return items;
  }

  const filteredItems = items.filter((item) => item.id !== nextItem.id);
  return [nextItem, ...filteredItems];
}

function normalizeList(value) {
  if (Array.isArray(value)) {
    return value.filter(Boolean);
  }

  if (typeof value === "string" && value.trim()) {
    return [value.trim()];
  }

  return [];
}

function normalizePrescription(prescription) {
  if (!prescription) {
    return null;
  }

  const explanation = prescription.llmExplanation || prescription.explanation || {};
  const medicines =
    Array.isArray(explanation.medicines) && explanation.medicines.length > 0
      ? explanation.medicines
      : Array.isArray(prescription.medicines)
        ? prescription.medicines
        : [];

  return {
    id: prescription._id || prescription.id,
    date: prescription.createdAt || prescription.date || new Date().toISOString(),
    ocrText: prescription.rawOcrText || prescription.ocrText || "",
    summary: explanation.summary || prescription.summary || "",
    medicines,
    warningsForPatient: normalizeList(
      explanation.warningsForPatient
      || explanation.warnings
      || prescription.warningsForPatient
      || prescription.warnings,
    ),
    generalInstructions: normalizeList(
      explanation.generalInstructions
      || explanation.generalAdvice
      || prescription.generalInstructions,
    ),
    disclaimer: explanation.disclaimer || prescription.disclaimer || "",
    status: prescription.status || "explained",
    sourceImage: prescription.sourceImage || null,
  };
}

function normalizeSymptomRecord(record) {
  if (!record) {
    return null;
  }

  const analysis = record.data?.analysis || record.analysis || {};
  const symptoms = record.data?.symptoms || record.symptoms || record.title || "";

  return {
    id: record._id || record.id,
    date: record.recordDate || record.createdAt || record.date || new Date().toISOString(),
    symptoms,
    analysis,
    messages: record.messages || record.data?.messages || [],
    assistantMessage: record.assistantMessage || record.data?.assistantMessage || "",
    isEmergency:
      record.isEmergency
      || record.data?.urgencyLevel === "emergency"
      || analysis.urgencyLevel === "emergency",
  };
}

function normalizeReminder(reminder) {
  if (!reminder) {
    return null;
  }

  return {
    id: reminder._id || reminder.id,
    medicineName: reminder.medicineName || "",
    dosage: reminder.dosage || "",
    frequency: reminder.frequency || "once_daily",
    times: Array.isArray(reminder.times) ? reminder.times : [],
    instructions: reminder.instructions || "",
    isActive: reminder.isActive ?? true,
    startDate: reminder.startDate || null,
    endDate: reminder.endDate || null,
    createdAt: reminder.createdAt || new Date().toISOString(),
  };
}

export function HealthProvider({ children }) {
  const { user, isAuthenticated } = useAuth();
  const [prescriptions, setPrescriptions] = useState([]);
  const [symptoms, setSymptoms] = useState([]);
  const [reminders, setReminders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hydratedUserId, setHydratedUserId] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function loadHealthData() {
      if (!user?._id || !isAuthenticated) {
        setPrescriptions([]);
        setSymptoms([]);
        setReminders([]);
        setHydratedUserId(null);
        setLoading(false);
        return;
      }

      setLoading(true);

      const [prescriptionsResult, symptomsResult, remindersResult] =
        await Promise.allSettled([
          prescriptionAPI.getHistory(),
          symptomAPI.getHistory(),
          reminderAPI.getAll(),
        ]);

      if (cancelled) {
        return;
      }

      if (prescriptionsResult.status === "fulfilled") {
        setPrescriptions(
          (prescriptionsResult.value.data.prescriptions || [])
            .map(normalizePrescription)
            .filter(Boolean),
        );
      } else {
        console.error("Failed to load prescription history:", prescriptionsResult.reason);
        setPrescriptions([]);
      }

      if (symptomsResult.status === "fulfilled") {
        setSymptoms(
          (symptomsResult.value.data.symptoms || [])
            .map(normalizeSymptomRecord)
            .filter(Boolean),
        );
      } else {
        console.error("Failed to load symptom history:", symptomsResult.reason);
        setSymptoms([]);
      }

      if (remindersResult.status === "fulfilled") {
        setReminders(
          (remindersResult.value.data.reminders || [])
            .map(normalizeReminder)
            .filter(Boolean),
        );
      } else {
        console.error("Failed to load reminders:", remindersResult.reason);
        setReminders([]);
      }

      setHydratedUserId(user._id);
      setLoading(false);
    }

    loadHealthData();

    return () => {
      cancelled = true;
    };
  }, [isAuthenticated, user?._id]);

  const addPrescription = (prescription) => {
    const normalizedPrescription = normalizePrescription(prescription);

    if (!normalizedPrescription) {
      return null;
    }

    setPrescriptions((previousPrescriptions) =>
      upsertById(previousPrescriptions, normalizedPrescription),
    );

    return normalizedPrescription;
  };

  const addSymptomSession = (session) => {
    const normalizedSession = normalizeSymptomRecord(session);

    if (!normalizedSession) {
      return null;
    }

    setSymptoms((previousSymptoms) =>
      upsertById(previousSymptoms, normalizedSession),
    );

    return normalizedSession;
  };

  const addReminder = async (reminder) => {
    const response = await reminderAPI.create(reminder);
    const normalizedReminder = normalizeReminder(response.data.reminder);

    setReminders((previousReminders) =>
      upsertById(previousReminders, normalizedReminder),
    );

    return normalizedReminder;
  };

  const updateReminder = async (id, updates) => {
    const response = await reminderAPI.update(id, updates);
    const normalizedReminder = normalizeReminder(response.data.reminder);

    setReminders((previousReminders) =>
      upsertById(previousReminders, normalizedReminder),
    );

    return normalizedReminder;
  };

  const deleteReminder = async (id) => {
    await reminderAPI.delete(id);
    setReminders((previousReminders) =>
      previousReminders.filter((reminder) => reminder.id !== id),
    );
  };

  const toggleReminder = async (id) => {
    const currentReminder = reminders.find((reminder) => reminder.id === id);

    if (!currentReminder) {
      return null;
    }

    return updateReminder(id, { isActive: !currentReminder.isActive });
  };

  const getHealthContext = () => {
    return {
      chronicConditions: user?.chronicConditions || [],
      allergies: user?.allergies || [],
      age: user?.age,
      gender: user?.gender,
      recentSymptoms: symptoms.slice(0, 5).map((session) => session.symptoms),
      currentMedications: prescriptions
        .slice(0, 3)
        .flatMap((prescription) => prescription.medicines?.map((medicine) => medicine.name) || []),
    };
  };

  const getUpcomingReminders = () => {
    const now = new Date();
    const currentTime = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;

    return reminders
      .filter((reminder) => reminder.isActive)
      .filter((reminder) => reminder.times?.some((time) => time >= currentTime))
      .sort((firstReminder, secondReminder) => {
        const firstTime =
          firstReminder.times?.find((time) => time >= currentTime)
          || firstReminder.times?.[0]
          || "23:59";
        const secondTime =
          secondReminder.times?.find((time) => time >= currentTime)
          || secondReminder.times?.[0]
          || "23:59";

        return firstTime.localeCompare(secondTime);
      })
      .slice(0, 5);
  };

  const hydrated = useMemo(
    () => !user?._id || (!loading && hydratedUserId === user._id),
    [hydratedUserId, loading, user?._id],
  );

  return (
    <HealthContext.Provider
      value={{
        prescriptions,
        symptoms,
        reminders,
        loading,
        hydrated,
        addPrescription,
        addSymptomSession,
        addReminder,
        updateReminder,
        deleteReminder,
        toggleReminder,
        getHealthContext,
        getUpcomingReminders,
      }}
    >
      {children}
    </HealthContext.Provider>
  );
}

export function useHealth() {
  const context = useContext(HealthContext);
  if (!context) {
    throw new Error("useHealth must be used within HealthProvider");
  }
  return context;
}
