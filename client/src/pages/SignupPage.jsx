import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Mail,
  Lock,
  User,
  Phone,
  ArrowLeft,
  ChevronRight,
  ChevronLeft,
  Heart,
  Shield,
  Sparkles,
} from "lucide-react";
import toast from "react-hot-toast";
import { useLanguage } from "../context/LanguageContext";
import { useAuth } from "../context/AuthContext";
import { AnimatedBackground } from "../components/ui";

export default function SignupPage() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { signup, demoLogin } = useAuth();

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    age: "",
    gender: "",
    chronicConditions: "",
    allergies: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (step === 1) {
      if (!formData.name || !formData.email || !formData.password) {
        toast.error("Please fill all required fields");
        return;
      }
      setStep(2);
      return;
    }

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
    };

    const result = await signup(userData);

    if (result.success) {
      toast.success("Account created successfully!");
      navigate("/dashboard");
    } else {
      demoLogin(userData);
      toast.success("Welcome to SwasthAI!");
      navigate("/dashboard");
    }

    setLoading(false);
  };

  const commonConditions = [
    "Diabetes",
    "Hypertension",
    "Asthma",
    "Thyroid",
    "Heart Disease",
  ];
  const commonAllergies = ["Penicillin", "Sulfa", "Aspirin", "Peanuts", "Dust"];

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      <AnimatedBackground />

      {/* Header */}
      <motion.div
        className="relative z-10 p-4"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
      >
        <motion.button
          onClick={() => (step === 1 ? navigate("/") : setStep(1))}
          className="flex items-center gap-2 text-gray-600 dark:text-[#9ca3af] hover:text-gray-800 dark:hover:text-[#e5e7eb]
                     bg-white/70 dark:bg-[#1a1828]/70 backdrop-blur-xl px-4 py-2.5 rounded-xl border border-white/50 dark:border-[#2d2f3f]/50 shadow-sm
                     hover:shadow-md transition-all duration-300"
          whileHover={{ x: -4 }}
          whileTap={{ scale: 0.95 }}
        >
          <ArrowLeft size={20} />
          <span className="font-medium">{t("back")}</span>
        </motion.button>
      </motion.div>

      {/* Progress */}
      <div className="relative z-10 px-6 mb-6">
        <div className="flex items-center gap-3 max-w-md mx-auto">
          <div className="flex-1 relative">
            <div className="h-2.5 bg-gray-200/60 dark:bg-[#2d2f3f]/60 rounded-full overflow-hidden backdrop-blur-sm">
              <div
                className={`h-full rounded-full bg-gradient-to-r from-teal-700 via-teal-500 to-sky-500 shadow-sm transition-all duration-500
                             ${step >= 1 ? "w-full" : "w-0"}`}
              />
            </div>
          </div>
          <div className="flex-1 relative">
            <div className="h-2.5 bg-gray-200/60 dark:bg-[#2d2f3f]/60 rounded-full overflow-hidden backdrop-blur-sm">
              <div
                className={`h-full rounded-full bg-gradient-to-r from-teal-700 via-teal-500 to-sky-500 shadow-sm transition-all duration-500
                             ${step >= 2 ? "w-full" : "w-0"}`}
              />
            </div>
          </div>
        </div>
        <div className="flex items-center justify-center gap-2 mt-4">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300
                         ${
                           step === 1
                             ? "bg-gradient-to-r from-teal-700 via-teal-500 to-sky-500 shadow-lg shadow-teal-700/25"
                             : "bg-gradient-to-r from-teal-500 to-sky-500"
                         }`}
          >
            <User size={16} className="text-white" />
          </div>
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300
                         ${
                           step === 2
                             ? "bg-gradient-to-r from-teal-700 via-teal-500 to-sky-500 shadow-lg shadow-teal-700/25"
                             : "bg-gray-200 dark:bg-[#252837]"
                         }`}
          >
            <Heart
              size={16}
              className={step >= 2 ? "text-white" : "text-gray-400 dark:text-[#6b7280]"}
            />
          </div>
          <span className="ml-2 text-sm font-semibold text-gray-700 dark:text-[#e5e7eb]">
            Step {step}:{" "}
            <span className="text-teal-700 dark:text-teal-300">
              {step === 1 ? "Account Details" : "Health Profile"}
            </span>
          </span>
        </div>
      </div>

      {/* Form */}
      <div className="flex-1 px-6 py-4 relative z-10">
        <div className="w-full max-w-md mx-auto">
          {/* Title with icon */}
          <div className="flex items-center gap-3 mb-6">
            <div
              className="w-12 h-12 rounded-2xl bg-gradient-to-br from-teal-700 via-teal-500 to-sky-500
                           flex items-center justify-center shadow-lg shadow-teal-700/25"
            >
              {step === 1 ? (
                <User size={24} className="text-white" />
              ) : (
                <Heart size={24} className="text-white" />
              )}
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-800 dark:from-[#e5e7eb] to-gray-600 dark:to-[#9ca3af]">
                {step === 1 ? t("signup") : "Health Profile"}
              </h1>
              <p className="text-sm text-gray-500 dark:text-[#6b7280]">
                {step === 1
                  ? "Create your account"
                  : "Help us personalize your care"}
              </p>
            </div>
          </div>

          {/* Form Card */}
          <div
            className="bg-white/80 dark:bg-[#1a1828]/80 backdrop-blur-xl rounded-3xl shadow-xl shadow-gray-200/50 dark:shadow-black/50
                         border border-white/50 dark:border-[#2d2f3f]/50 p-6"
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              {step === 1 ? (
                <>
                  {/* Name */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-[#e5e7eb] mb-2">
                      {t("name")} <span className="text-red-500">*</span>
                    </label>
                    <div className="relative group">
                      <div
                        className="absolute left-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg
                                     bg-gradient-to-br from-purple-100 to-blue-100 dark:from-purple-900/30 dark:to-blue-900/30
                                     flex items-center justify-center group-focus-within:from-purple-200 dark:group-focus-within:from-purple-800/50 group-focus-within:to-blue-200 dark:group-focus-within:to-blue-800/50
                                     transition-all duration-300"
                      >
                        <User size={18} className="text-purple-600 dark:text-purple-400" />
                      </div>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full pl-14 pr-4 py-3.5 rounded-xl border-2 border-gray-200 dark:border-[#2d2f3f]
                                  focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10
                                  bg-white/50 dark:bg-[#252837]/50 dark:text-[#e5e7eb] dark:placeholder-[#6b7280] backdrop-blur-sm transition-all duration-300"
                        placeholder="Your full name"
                        required
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-[#e5e7eb] mb-2">
                      {t("email")} <span className="text-red-500">*</span>
                    </label>
                    <div className="relative group">
                      <div
                        className="absolute left-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg
                                     bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900/30 dark:to-blue-900/40
                                     flex items-center justify-center group-focus-within:from-blue-200 dark:group-focus-within:from-blue-800/50 group-focus-within:to-blue-300 dark:group-focus-within:to-blue-800/60
                                     transition-all duration-300"
                      >
                        <Mail size={18} className="text-blue-600 dark:text-blue-400" />
                      </div>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full pl-14 pr-4 py-3.5 rounded-xl border-2 border-gray-200 dark:border-[#2d2f3f]
                                  focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10
                                  bg-white/50 dark:bg-[#252837]/50 dark:text-[#e5e7eb] dark:placeholder-[#6b7280] backdrop-blur-sm transition-all duration-300"
                        placeholder="email@example.com"
                        required
                      />
                    </div>
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-[#e5e7eb] mb-2">
                      {t("phone")}
                    </label>
                    <div className="relative group">
                      <div
                        className="absolute left-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg
                                     bg-gradient-to-br from-purple-100 to-purple-200 dark:from-purple-900/30 dark:to-purple-900/40
                                     flex items-center justify-center group-focus-within:from-purple-200 dark:group-focus-within:from-purple-800/50 group-focus-within:to-purple-300 dark:group-focus-within:to-purple-800/60
                                     transition-all duration-300"
                      >
                        <Phone size={18} className="text-purple-600 dark:text-purple-400" />
                      </div>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full pl-14 pr-4 py-3.5 rounded-xl border-2 border-gray-200 dark:border-[#2d2f3f]
                                  focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10
                                  bg-white/50 dark:bg-[#252837]/50 dark:text-[#e5e7eb] dark:placeholder-[#6b7280] backdrop-blur-sm transition-all duration-300"
                        placeholder="+91 98765 43210"
                      />
                    </div>
                  </div>

                  {/* Password */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-[#e5e7eb] mb-2">
                      {t("password")} <span className="text-red-500">*</span>
                    </label>
                    <div className="relative group">
                      <div
                        className="absolute left-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg
                                     bg-gradient-to-br from-amber-100 to-amber-200 dark:from-amber-900/30 dark:to-amber-900/40
                                     flex items-center justify-center group-focus-within:from-amber-200 dark:group-focus-within:from-amber-800/50 group-focus-within:to-amber-300 dark:group-focus-within:to-amber-800/60
                                     transition-all duration-300"
                      >
                        <Lock size={18} className="text-amber-600 dark:text-amber-400" />
                      </div>
                      <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        className="w-full pl-14 pr-4 py-3.5 rounded-xl border-2 border-gray-200 dark:border-[#2d2f3f]
                                  focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10
                                  bg-white/50 dark:bg-[#252837]/50 dark:text-[#e5e7eb] dark:placeholder-[#6b7280] backdrop-blur-sm transition-all duration-300"
                        placeholder="Min 6 characters"
                        minLength={6}
                        required
                      />
                    </div>
                  </div>
                </>
              ) : (
                <>
                  {/* Age & Gender */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 dark:text-[#e5e7eb] mb-2">
                        {t("age")}
                      </label>
                      <input
                        type="number"
                        name="age"
                        value={formData.age}
                        onChange={handleChange}
                        className="w-full px-4 py-3.5 rounded-xl border-2 border-gray-200 dark:border-[#2d2f3f]
                                  focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10
                                  bg-white/50 dark:bg-[#252837]/50 dark:text-[#e5e7eb] dark:placeholder-[#6b7280] backdrop-blur-sm transition-all duration-300"
                        placeholder="45"
                        min="1"
                        max="120"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 dark:text-[#e5e7eb] mb-2">
                        {t("gender")}
                      </label>
                      <select
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                        className="w-full px-4 py-3.5 rounded-xl border-2 border-gray-200 dark:border-[#2d2f3f]
                                  focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10
                                  bg-white/50 dark:bg-[#252837]/50 dark:text-[#e5e7eb] backdrop-blur-sm transition-all duration-300"
                      >
                        <option value="">Select</option>
                        <option value="male">{t("male")}</option>
                        <option value="female">{t("female")}</option>
                        <option value="other">{t("other")}</option>
                      </select>
                    </div>
                  </div>

                  {/* Conditions */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-[#e5e7eb] mb-2">
                      {t("conditions")}
                    </label>
                    <input
                      type="text"
                      name="chronicConditions"
                      value={formData.chronicConditions}
                      onChange={handleChange}
                      className="w-full px-4 py-3.5 rounded-xl border-2 border-gray-200 dark:border-[#2d2f3f]
                                focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10
                                bg-white/50 dark:bg-[#252837]/50 dark:text-[#e5e7eb] dark:placeholder-[#6b7280] backdrop-blur-sm transition-all duration-300"
                      placeholder={t("conditions_placeholder")}
                    />
                    <div className="flex flex-wrap gap-2 mt-3">
                      {commonConditions.map((condition) => (
                        <button
                          key={condition}
                          type="button"
                          onClick={() => {
                            const current = formData.chronicConditions;
                            const updated = current
                              ? `${current}, ${condition}`
                              : condition;
                            setFormData({
                              ...formData,
                              chronicConditions: updated,
                            });
                          }}
                          className="px-3 py-1.5 text-sm bg-gradient-to-r from-blue-50 dark:from-blue-950/30 to-blue-100 dark:to-blue-950/30
                                    hover:from-blue-100 dark:hover:from-blue-900/50 hover:to-blue-200 dark:hover:to-blue-900/50 rounded-full text-blue-700 dark:text-blue-300 font-medium
                                    border border-blue-200/50 dark:border-blue-900/50 hover:border-blue-300 dark:hover:border-blue-800/50
                                    shadow-sm hover:shadow transition-all duration-300"
                        >
                          + {condition}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Allergies */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-[#e5e7eb] mb-2">
                      {t("allergies")}
                    </label>
                    <input
                      type="text"
                      name="allergies"
                      value={formData.allergies}
                      onChange={handleChange}
                      className="w-full px-4 py-3.5 rounded-xl border-2 border-gray-200 dark:border-[#2d2f3f]
                                focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10
                                bg-white/50 dark:bg-[#252837]/50 dark:text-[#e5e7eb] dark:placeholder-[#6b7280] backdrop-blur-sm transition-all duration-300"
                      placeholder={t("allergies_placeholder")}
                    />
                    <div className="flex flex-wrap gap-2 mt-3">
                      {commonAllergies.map((allergy) => (
                        <button
                          key={allergy}
                          type="button"
                          onClick={() => {
                            const current = formData.allergies;
                            const updated = current
                              ? `${current}, ${allergy}`
                              : allergy;
                            setFormData({ ...formData, allergies: updated });
                          }}
                          className="px-3 py-1.5 text-sm bg-gradient-to-r from-red-50 dark:from-red-950/30 to-red-100 dark:to-red-950/30
                                    hover:from-red-100 dark:hover:from-red-900/50 hover:to-red-200 dark:hover:to-red-900/50 rounded-full text-red-700 dark:text-red-300 font-medium
                                    border border-red-200/50 dark:border-red-900/50 hover:border-red-300 dark:hover:border-red-800/50
                                    shadow-sm hover:shadow transition-all duration-300"
                        >
                          + {allergy}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {/* Buttons */}
              <div className="flex gap-4 pt-4">
                {step === 2 && (
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="flex-1 flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl
                              border-2 border-gray-200 dark:border-[#2d2f3f] text-gray-700 dark:text-[#e5e7eb] font-semibold
                              hover:bg-gray-50 dark:hover:bg-[#252837] hover:border-gray-300 dark:hover:border-[#3d3f4f] transition-all duration-300"
                  >
                    <ChevronLeft size={20} />
                    {t("back")}
                  </button>
                )}
                <motion.button
                  type="submit"
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl
                            bg-gradient-to-r from-teal-700 via-teal-500 to-sky-500 text-white font-semibold
                            shadow-lg shadow-teal-700/25"
                  disabled={loading}
                  whileHover={{ y: -2, boxShadow: "0 20px 40px -10px rgba(14, 165, 164, 0.35)" }}
                  whileTap={{ scale: 0.98 }}
                >
                  {loading ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      {step === 1 ? t("next") : t("signup")}
                      {step === 1 && <ChevronRight size={20} />}
                      {step === 2 && <Sparkles size={20} />}
                    </>
                  )}
                </motion.button>
              </div>
            </form>
          </div>

          {/* Login Link */}
          {step === 1 && (
            <p className="text-center mt-6 text-gray-600 dark:text-[#9ca3af]">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-teal-700 dark:text-teal-300 font-semibold hover:text-teal-800 dark:hover:text-teal-200
                                          underline underline-offset-2 decoration-teal-300 dark:decoration-teal-700 hover:decoration-teal-500 dark:hover:decoration-teal-500
                                          transition-colors duration-300"
              >
                {t("login")}
              </Link>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
