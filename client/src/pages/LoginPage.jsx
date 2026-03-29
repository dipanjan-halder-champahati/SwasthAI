import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowLeft,
  Sparkles,
  Zap,
} from "lucide-react";
import toast from "react-hot-toast";
import { useLanguage } from "../context/LanguageContext";
import { useAuth } from "../context/AuthContext";
import { AnimatedBackground, GradientButton } from "../components/ui";

export default function LoginPage() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { login, demoLogin } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const result = await login(formData.email, formData.password);

    if (result.success) {
      toast.success(t("success"));
      navigate("/dashboard");
    } else {
      toast.error(result.message || t("error"));
    }

    setLoading(false);
  };

  const handleDemoLogin = () => {
    demoLogin({
      name: "Demo User",
      email: "demo@swasthai.com",
      age: 45,
      gender: "male",
      chronicConditions: ["Diabetes", "Hypertension"],
      allergies: ["Penicillin"],
    });
    toast.success("Welcome to SwasthAI Demo!");
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex flex-col overflow-hidden">
      <AnimatedBackground />

      {/* Header */}
      <motion.div
        className="p-4"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
      >
        <motion.button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors bg-white/70 dark:bg-[#1a1828]/70 backdrop-blur-xl px-4 py-2.5 rounded-xl border border-white/50 dark:border-[#2d2f3f] shadow-sm"
          whileHover={{ x: -4 }}
          whileTap={{ scale: 0.95 }}
        >
          <ArrowLeft size={20} />
          <span className="font-medium">{t("back")}</span>
        </motion.button>
      </motion.div>

      {/* Login Form */}
      <div className="flex-1 flex items-center justify-center px-6 py-8">
        <motion.div
          className="w-full max-w-md"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Logo & Title */}
          <div className="text-center mb-8">
            <motion.div
              className="relative w-24 h-24 mx-auto mb-6"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
            >
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-teal-700 via-teal-500 to-sky-500 rounded-2xl blur-xl opacity-40" />

              {/* Rotated background */}
              <div className="absolute inset-0 bg-gradient-to-br from-teal-500 via-sky-500 to-amber-400 rounded-2xl rotate-6 opacity-25" />

              {/* Main logo */}
              <motion.div
                className="relative w-full h-full bg-gradient-to-br from-teal-700 via-teal-500 to-sky-500 rounded-2xl flex items-center justify-center shadow-2xl shadow-teal-700/30"
                animate={{ rotate: [0, 1.5, 0, -1.5, 0] }}
                transition={{ duration: 6, repeat: Infinity }}
              >
                <span className="text-white text-5xl font-bold">S</span>
                <motion.div
                  className="absolute -top-2 -right-2 w-7 h-7 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Sparkles size={14} className="text-white" />
                </motion.div>
              </motion.div>
            </motion.div>

            <motion.h1
              className="text-4xl font-bold gradient-text mb-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              {t("login")}
            </motion.h1>
            <motion.p
              className="text-gray-500 dark:text-gray-400 text-lg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              {t("welcome")} to SwasthAI
            </motion.p>
          </div>

          {/* Form Card with animated gradient border */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            {/* Animated gradient border */}
            <div className="absolute -inset-[2px] bg-gradient-to-r from-teal-700 via-teal-500 to-sky-500 rounded-3xl opacity-55 blur-sm" />
            <motion.div
              className="absolute -inset-[2px] bg-gradient-to-r from-teal-700 via-teal-500 to-sky-500 rounded-3xl"
              style={{ backgroundSize: "200% 200%" }}
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{ duration: 4.5, repeat: Infinity }}
            />

            {/* Card content */}
            <div className="relative bg-white/90 dark:bg-[#1a1828]/90 backdrop-blur-xl rounded-3xl p-8 shadow-2xl">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Email */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    {t("email")}
                  </label>
                  <div className="relative group">
                    <motion.div
                      className={`absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300 ${
                        focusedField === "email"
                          ? "bg-gradient-to-br from-teal-100 to-sky-100 dark:from-teal-500/16 dark:to-sky-500/16"
                          : "bg-gray-100 dark:bg-gray-800"
                      }`}
                      animate={focusedField === "email" ? { scale: 1.05 } : { scale: 1 }}
                    >
                      <Mail size={18} className={focusedField === "email" ? "text-teal-600 dark:text-teal-300" : "text-gray-400 dark:text-gray-500"} />
                    </motion.div>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      onFocus={() => setFocusedField("email")}
                      onBlur={() => setFocusedField(null)}
                      className="w-full pl-16 h-14 rounded-xl border-2 border-gray-200 dark:border-[#2d2f3f] bg-white/80 dark:bg-[#252837]/80 dark:text-[#e5e7eb] backdrop-blur-sm focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 transition-all duration-300"
                      placeholder="email@example.com"
                      required
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    {t("password")}
                  </label>
                  <div className="relative group">
                    <motion.div
                      className={`absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300 ${
                        focusedField === "password"
                          ? "bg-gradient-to-br from-teal-100 to-sky-100 dark:from-teal-500/16 dark:to-sky-500/16"
                          : "bg-gray-100 dark:bg-gray-800"
                      }`}
                      animate={focusedField === "password" ? { scale: 1.05 } : { scale: 1 }}
                    >
                      <Lock size={18} className={focusedField === "password" ? "text-teal-600 dark:text-teal-300" : "text-gray-400 dark:text-gray-500"} />
                    </motion.div>
                    <input
                      type={showPassword ? "text" : "password"}
                      value={formData.password}
                      onChange={(e) =>
                        setFormData({ ...formData, password: e.target.value })
                      }
                      onFocus={() => setFocusedField("password")}
                      onBlur={() => setFocusedField(null)}
                      className="w-full pl-16 pr-14 h-14 rounded-xl border-2 border-gray-200 dark:border-[#2d2f3f] bg-white/80 dark:bg-[#252837]/80 dark:text-[#e5e7eb] backdrop-blur-sm focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 transition-all duration-300"
                      placeholder="Enter your password"
                      required
                    />
                    <motion.button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 hover:text-teal-600 dark:hover:text-teal-300 transition-colors p-1"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </motion.button>
                  </div>
                </div>

                {/* Submit Button with shine effect */}
                <motion.button
                  type="submit"
                  className="relative w-full h-14 px-6 text-lg font-semibold rounded-xl text-white overflow-hidden bg-gradient-to-r from-teal-700 via-teal-500 to-sky-500 shadow-lg shadow-teal-700/25 disabled:opacity-50"
                  style={{ backgroundSize: "200% auto" }}
                  whileHover={{
                    backgroundPosition: "right center",
                    boxShadow: "0 20px 40px -10px rgba(14, 165, 164, 0.4)",
                    y: -2,
                  }}
                  whileTap={{ scale: 0.98 }}
                  disabled={loading}
                >
                  {/* Shine effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                    initial={{ x: "-100%" }}
                    animate={{ x: "200%" }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      repeatDelay: 2,
                    }}
                  />
                  <span className="relative z-10 flex items-center justify-center">
                    {loading ? (
                      <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      t("login")
                    )}
                  </span>
                </motion.button>
              </form>

              {/* Divider */}
              <div className="flex items-center gap-4 my-6">
                <div className="flex-1 border-t border-gray-200 dark:border-[#2d2f3f]" />
                <span className="text-gray-400 dark:text-gray-500 text-sm font-medium px-2">
                  {t("or")}
                </span>
                <div className="flex-1 border-t border-gray-200 dark:border-[#2d2f3f]" />
              </div>

              {/* Demo Login */}
              <GradientButton
                onClick={handleDemoLogin}
                variant="accent"
                icon={Zap}
                className="w-full"
              >
                Try Demo (No Login Required)
              </GradientButton>
            </div>
          </motion.div>

          {/* Signup Link */}
          <motion.p
            className="text-center mt-8 text-gray-600 dark:text-gray-400"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="text-teal-700 dark:text-teal-300 font-semibold hover:text-teal-800 dark:hover:text-teal-200 transition-colors"
            >
              {t("signup")}
            </Link>
          </motion.p>
        </motion.div>
      </div>
    </div>
  );
}

