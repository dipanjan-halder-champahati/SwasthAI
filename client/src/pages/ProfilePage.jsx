import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  User,
  LogOut,
  Save,
  Plus,
  X,
  Globe,
  Settings,
  Heart,
  Shield,
} from "lucide-react";
import toast from "react-hot-toast";
import { useLanguage } from "../context/LanguageContext";
import { useAuth } from "../context/AuthContext";

export default function ProfilePage() {
  const navigate = useNavigate();
  const { t, currentLanguage, setLanguage, availableLanguages } = useLanguage();
  const { user, updateProfile, logout, demoLogin } = useAuth();

  const [formData, setFormData] = useState({
    name: user?.name || "",
    phone: user?.phone || "",
    age: user?.age || "",
    gender: user?.gender || "",
    chronicConditions: user?.chronicConditions?.join(", ") || "",
    allergies: user?.allergies?.join(", ") || "",
  });
  const [loading, setLoading] = useState(false);
  const [newCondition, setNewCondition] = useState("");
  const [newAllergy, setNewAllergy] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const userData = {
      ...formData,
      age: parseInt(formData.age) || undefined,
      chronicConditions: formData.chronicConditions
        .split(",")
        .map((c) => c.trim())
        .filter(Boolean),
      allergies: formData.allergies
        .split(",")
        .map((a) => a.trim())
        .filter(Boolean),
      language: currentLanguage,
    };

    demoLogin(userData);
    toast.success("Profile updated!");
    setLoading(false);
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const addCondition = () => {
    if (newCondition.trim()) {
      const current = formData.chronicConditions;
      const updated = current
        ? `${current}, ${newCondition.trim()}`
        : newCondition.trim();
      setFormData({ ...formData, chronicConditions: updated });
      setNewCondition("");
    }
  };

  const addAllergy = () => {
    if (newAllergy.trim()) {
      const current = formData.allergies;
      const updated = current
        ? `${current}, ${newAllergy.trim()}`
        : newAllergy.trim();
      setFormData({ ...formData, allergies: updated });
      setNewAllergy("");
    }
  };

  const removeCondition = (condition) => {
    const conditions = formData.chronicConditions
      .split(",")
      .map((c) => c.trim())
      .filter((c) => c !== condition);
    setFormData({ ...formData, chronicConditions: conditions.join(", ") });
  };

  const removeAllergy = (allergy) => {
    const allergies = formData.allergies
      .split(",")
      .map((a) => a.trim())
      .filter((a) => a !== allergy);
    setFormData({ ...formData, allergies: allergies.join(", ") });
  };

  const conditions = formData.chronicConditions
    .split(",")
    .map((c) => c.trim())
    .filter(Boolean);
  const allergies = formData.allergies
    .split(",")
    .map((a) => a.trim())
    .filter(Boolean);

  const langFlags = {
    en: "🇬🇧",
    hi: "🇮🇳",
    bn: "🇮🇳",
  };

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="section-entrance-soft flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="icon-badge h-12 w-12 rounded-2xl">
            <Settings size={24} className="text-white" />
          </div>
          <div>
            <h1 className="page-title">{t("profile")}</h1>
            <p className="page-subtitle">Manage your account</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 rounded-2xl border border-[var(--status-danger-border)] bg-[var(--status-danger-surface)] px-4 py-3 font-semibold text-[var(--status-danger-text)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_30px_-22px_rgba(239,68,68,0.32)]"
        >
          <LogOut size={18} />
          {t("logout")}
        </button>
      </div>

      {/* Avatar Card */}
      <div
        className="bg-gradient-to-br from-primary-500 via-primary-600 to-teal-500
                     rounded-3xl p-6 shadow-xl shadow-primary-500/30 relative overflow-hidden"
      >
        {/* Decorative circles */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-20 h-20 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />

        <div className="relative flex flex-col items-center">
          <div
            className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-3xl
                         flex items-center justify-center shadow-xl mb-4
                         border-2 border-white/30"
          >
            <User size={48} className="text-white" />
          </div>
          <h2 className="text-xl font-bold text-white">
            {user?.name || "User"}
          </h2>
          <p className="text-white/70 text-sm">{user?.email}</p>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Language */}
        <div
          className="bg-white/90 backdrop-blur-sm rounded-2xl border border-gray-100
                       shadow-lg shadow-gray-200/50 p-5"
        >
          <div className="flex items-center gap-2 mb-4">
            <div
              className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-100 to-purple-200
                           flex items-center justify-center"
            >
              <Globe size={16} className="text-purple-600" />
            </div>
            <label className="text-sm font-bold text-gray-700">
              Language / भाषा / ভাষা
            </label>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {availableLanguages.map((lang) => (
              <button
                key={lang.code}
                type="button"
                onClick={() => setLanguage(lang.code)}
                className={`py-4 rounded-xl border-2 transition-all duration-300 ${
                  currentLanguage === lang.code
                    ? "border-primary-500 bg-gradient-to-br from-primary-50 to-primary-100 text-primary-700 shadow-lg shadow-primary-500/20"
                    : "border-gray-200 text-gray-600 hover:border-gray-300 hover:bg-gray-50"
                }`}
              >
                <span className="text-xl mb-1 block">
                  {langFlags[lang.code]}
                </span>
                <span className="text-sm font-semibold">{lang.nativeName}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Basic Info */}
        <div
          className="bg-white/90 backdrop-blur-sm rounded-2xl border border-gray-100
                       shadow-lg shadow-gray-200/50 p-5 space-y-4"
        >
          <div className="flex items-center gap-2 mb-2">
            <div
              className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-100 to-blue-200
                           flex items-center justify-center"
            >
              <User size={16} className="text-blue-600" />
            </div>
            <h2 className="text-sm font-bold text-gray-700">
              Basic Information
            </h2>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              {t("name")}
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-3.5 rounded-xl border-2 border-gray-200
                        focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10
                        bg-white/80 transition-all duration-300"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                {t("age")}
              </label>
              <input
                type="number"
                name="age"
                value={formData.age}
                onChange={handleChange}
                className="w-full px-4 py-3.5 rounded-xl border-2 border-gray-200
                          focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10
                          bg-white/80 transition-all duration-300"
                min="1"
                max="120"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                {t("gender")}
              </label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                className="w-full px-4 py-3.5 rounded-xl border-2 border-gray-200
                          focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10
                          bg-white/80 transition-all duration-300"
              >
                <option value="">Select</option>
                <option value="male">{t("male")}</option>
                <option value="female">{t("female")}</option>
                <option value="other">{t("other")}</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              {t("phone")}
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full px-4 py-3.5 rounded-xl border-2 border-gray-200
                        focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10
                        bg-white/80 transition-all duration-300"
            />
          </div>
        </div>

        {/* Health Conditions */}
        <div
          className="bg-white/90 backdrop-blur-sm rounded-2xl border border-gray-100
                       shadow-lg shadow-gray-200/50 p-5 space-y-4"
        >
          <div className="flex items-center gap-2 mb-2">
            <div
              className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-100 to-green-200
                           flex items-center justify-center"
            >
              <Heart size={16} className="text-green-600" />
            </div>
            <h2 className="text-sm font-bold text-gray-700">
              {t("conditions")}
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {conditions.map((condition, i) => (
              <span
                key={i}
                className="flex items-center gap-1.5 px-3 py-1.5
                          bg-gradient-to-r from-blue-50 to-blue-100
                          border border-blue-200/50 text-blue-700 rounded-xl text-sm font-medium
                          shadow-sm group"
              >
                {condition}
                <button
                  type="button"
                  onClick={() => removeCondition(condition)}
                  className="w-5 h-5 rounded-full bg-blue-200/50 flex items-center justify-center
                            opacity-60 group-hover:opacity-100 hover:bg-red-200 hover:text-red-600
                            transition-all duration-200"
                >
                  <X size={12} />
                </button>
              </span>
            ))}
            {conditions.length === 0 && (
              <span className="text-gray-400 text-sm">No conditions added</span>
            )}
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={newCondition}
              onChange={(e) => setNewCondition(e.target.value)}
              placeholder="Add condition..."
              className="flex-1 px-4 py-3 rounded-xl border-2 border-gray-200
                        focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10
                        bg-white/80 transition-all duration-300"
              onKeyPress={(e) =>
                e.key === "Enter" && (e.preventDefault(), addCondition())
              }
            />
            <button
              type="button"
              onClick={addCondition}
              className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600
                        flex items-center justify-center text-white shadow-lg shadow-blue-500/30
                        hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
            >
              <Plus size={20} />
            </button>
          </div>
        </div>

        {/* Allergies */}
        <div
          className="bg-white/90 backdrop-blur-sm rounded-2xl border border-gray-100
                       shadow-lg shadow-gray-200/50 p-5 space-y-4"
        >
          <div className="flex items-center gap-2 mb-2">
            <div
              className="w-8 h-8 rounded-lg bg-gradient-to-br from-red-100 to-red-200
                           flex items-center justify-center"
            >
              <Shield size={16} className="text-red-600" />
            </div>
            <h2 className="text-sm font-bold text-gray-700">
              {t("allergies")}
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {allergies.map((allergy, i) => (
              <span
                key={i}
                className="flex items-center gap-1.5 px-3 py-1.5
                          bg-gradient-to-r from-red-50 to-red-100
                          border border-red-200/50 text-red-700 rounded-xl text-sm font-medium
                          shadow-sm group"
              >
                <span className="text-xs">⚠️</span> {allergy}
                <button
                  type="button"
                  onClick={() => removeAllergy(allergy)}
                  className="w-5 h-5 rounded-full bg-red-200/50 flex items-center justify-center
                            opacity-60 group-hover:opacity-100 hover:bg-red-300
                            transition-all duration-200"
                >
                  <X size={12} />
                </button>
              </span>
            ))}
            {allergies.length === 0 && (
              <span className="text-gray-400 text-sm">No allergies added</span>
            )}
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={newAllergy}
              onChange={(e) => setNewAllergy(e.target.value)}
              placeholder="Add allergy..."
              className="flex-1 px-4 py-3 rounded-xl border-2 border-gray-200
                        focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10
                        bg-white/80 transition-all duration-300"
              onKeyPress={(e) =>
                e.key === "Enter" && (e.preventDefault(), addAllergy())
              }
            />
            <button
              type="button"
              onClick={addAllergy}
              className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-500 to-red-600
                        flex items-center justify-center text-white shadow-lg shadow-red-500/30
                        hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
            >
              <Plus size={20} />
            </button>
          </div>
        </div>

        {/* Save Button */}
        <button
          type="submit"
          className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl
                    bg-gradient-to-r from-primary-500 to-primary-600 text-white font-bold text-lg
                    shadow-xl shadow-primary-500/30 hover:shadow-2xl hover:shadow-primary-500/40
                    hover:-translate-y-0.5 transition-all duration-300"
          disabled={loading}
        >
          {loading ? (
            <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <>
              <Save size={22} />
              {t("save")}
            </>
          )}
        </button>
      </form>
    </div>
  );
}
