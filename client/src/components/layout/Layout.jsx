import { useEffect, useLayoutEffect, useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bell,
  FileText,
  Home,
  Moon,
  Stethoscope,
  Sun,
  User,
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";
import BrandLockup from "../branding/BrandLockup";
import LanguagePicker from "./LanguagePicker";

export default function Layout() {
  const { t } = useLanguage();
  const { user } = useAuth();
  const { toggleTheme, theme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const isDark = theme === "dark";

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    setScrolled(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { path: "/dashboard", icon: Home, label: t("home") },
    { path: "/prescription", icon: FileText, label: t("prescription") },
    { path: "/symptoms", icon: Stethoscope, label: t("symptoms") },
    { path: "/reminders", icon: Bell, label: t("reminders") },
    { path: "/profile", icon: User, label: t("profile") },
  ];

  const headerSurfaceStyle = {
    background: scrolled
      ? isDark
        ? "linear-gradient(180deg, rgba(6, 22, 28, 0.95), rgba(9, 27, 33, 0.9))"
        : "linear-gradient(180deg, rgba(255, 255, 255, 0.95), rgba(246, 251, 253, 0.9))"
      : isDark
        ? "linear-gradient(180deg, rgba(8, 24, 29, 0.88), rgba(8, 24, 29, 0.78))"
        : "linear-gradient(180deg, rgba(255, 255, 255, 0.84), rgba(250, 253, 255, 0.74))",
    borderBottom: `1px solid ${
      isDark ? "rgba(68, 110, 118, 0.28)" : "rgba(255, 255, 255, 0.72)"
    }`,
    boxShadow: scrolled
      ? isDark
        ? "0 18px 42px -28px rgba(1, 12, 18, 0.62)"
        : "0 18px 42px -28px rgba(17, 46, 60, 0.16)"
      : "none",
  };
  const desktopNavShellStyle = {
    background: isDark
      ? "linear-gradient(180deg, rgba(6, 20, 25, 0.88), rgba(9, 27, 33, 0.74))"
      : "linear-gradient(180deg, rgba(255, 255, 255, 0.9), rgba(246, 251, 253, 0.76))",
    borderColor: isDark
      ? "rgba(68, 110, 118, 0.3)"
      : "rgba(255, 255, 255, 0.74)",
    boxShadow: isDark
      ? "0 20px 38px -28px rgba(2, 12, 18, 0.56)"
      : "0 20px 38px -28px rgba(17, 46, 60, 0.12)",
  };
  const bottomNavStyle = {
    background: isDark
      ? "linear-gradient(180deg, rgba(8, 24, 29, 0.94), rgba(6, 18, 23, 0.98))"
      : "linear-gradient(180deg, rgba(255, 255, 255, 0.94), rgba(246, 251, 253, 0.98))",
    borderColor: isDark ? "rgba(68, 110, 118, 0.28)" : "rgba(255, 255, 255, 0.72)",
    boxShadow: isDark
      ? "0 -16px 36px -24px rgba(1, 12, 18, 0.58)"
      : "0 -16px 36px -24px rgba(17, 46, 60, 0.14)",
  };
  const headerActionStyle = {
    background: isDark
      ? "linear-gradient(180deg, rgba(10, 31, 38, 0.82), rgba(8, 24, 29, 0.72))"
      : "linear-gradient(180deg, rgba(255, 255, 255, 0.88), rgba(246, 251, 253, 0.76))",
    borderColor: "var(--glass-border)",
    boxShadow: isDark
      ? "0 18px 32px -28px rgba(1, 12, 18, 0.52)"
      : "0 18px 32px -28px rgba(17, 46, 60, 0.14)",
  };
  const activeDesktopPillStyle = {
    background: "linear-gradient(135deg, #0f766e 0%, #14b8a6 58%, #38bdf8 100%)",
    boxShadow: isDark
      ? "0 16px 30px -18px rgba(14, 165, 164, 0.82)"
      : "0 16px 30px -18px rgba(14, 165, 164, 0.36)",
  };
  const activeMobilePillStyle = {
    background: isDark
      ? "linear-gradient(180deg, rgba(20, 77, 88, 0.92), rgba(12, 50, 60, 0.84))"
      : "linear-gradient(180deg, rgba(236, 254, 255, 0.94), rgba(220, 252, 245, 0.88))",
    borderColor: isDark
      ? "rgba(94, 234, 212, 0.14)"
      : "rgba(15, 118, 110, 0.08)",
    boxShadow: isDark
      ? "0 18px 30px -24px rgba(2, 12, 18, 0.64)"
      : "0 18px 30px -24px rgba(14, 165, 164, 0.28)",
  };
  const getDesktopNavItemStyle = (active) =>
    active
      ? {
          color: "#ffffff",
          borderColor: "transparent",
          boxShadow: "none",
        }
      : {
          background: "transparent",
          color: isDark ? "#b9d0ca" : "#46616d",
          borderColor: "transparent",
          boxShadow: "none",
        };
  const getMobileNavItemStyle = (active) =>
    active
      ? {
          color: isDark ? "#d8fff7" : "#0f766e",
          borderColor: "transparent",
          boxShadow: "none",
        }
      : {
          background: "transparent",
          color: isDark ? "#86a09a" : "#7d96a0",
          borderColor: "transparent",
          boxShadow: "none",
        };

  return (
    <div
      className="min-h-screen pb-safe bg-transparent text-[var(--text-primary)]"
      style={{ minHeight: "100dvh" }}
    >
      <header
        className="sticky top-0 z-50 hidden transition-all duration-300 ease-in-out backdrop-blur-xl md:block"
        style={headerSurfaceStyle}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3">
          <button
            type="button"
            onClick={() => navigate("/dashboard")}
            className="flex cursor-pointer items-center gap-2 rounded-2xl transition-all duration-300 ease-in-out hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/30 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-teal-400/30 dark:focus-visible:ring-offset-[#0d2228]"
          >
            <BrandLockup size="md" />
          </button>

          <nav
            className="flex items-center gap-1 rounded-full border px-2 py-1.5 backdrop-blur-xl"
            style={desktopNavShellStyle}
          >
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end
                className="block rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/30 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-teal-400/30 dark:focus-visible:ring-offset-[#0d2228]"
              >
                {({ isActive }) => (
                  <span
                    className="relative flex items-center gap-2 overflow-hidden rounded-full border px-4 py-2.5 text-sm font-medium transition-all duration-300 ease-in-out active:scale-[0.98] hover:-translate-y-0.5 hover:bg-[var(--surface-highlight)]"
                    style={getDesktopNavItemStyle(isActive)}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="desktop-active-nav-pill"
                        className="absolute inset-0 rounded-full"
                        style={activeDesktopPillStyle}
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 34,
                        }}
                      />
                    ) : null}
                    <span className="relative z-10 flex items-center gap-2">
                      <item.icon size={18} />
                      <span>{item.label}</span>
                    </span>
                  </span>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <LanguagePicker />
            <button
              type="button"
              onClick={toggleTheme}
              className="flex h-11 w-11 items-center justify-center rounded-2xl border text-[var(--text-secondary)] shadow-sm transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:bg-[var(--surface-highlight)] hover:text-[var(--text-primary)] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/30 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-teal-400/30 dark:focus-visible:ring-offset-[#0d2228]"
              style={headerActionStyle}
              aria-label="Toggle theme"
            >
              {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
            </button>
            <div
              className="flex items-center gap-2 rounded-2xl border px-3 py-2.5"
              style={headerActionStyle}
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-teal-700 to-sky-500">
                <User size={14} className="text-white" />
              </div>
              <span className="text-sm font-medium text-[var(--text-primary)]">
                {user?.name?.split(" ")[0]}
              </span>
            </div>
          </div>
        </div>
      </header>

      <header
        className="sticky top-0 z-50 transition-all duration-300 ease-in-out backdrop-blur-xl md:hidden"
        style={headerSurfaceStyle}
      >
        <div
          className="flex items-center justify-between px-4 pb-3"
          style={{ paddingTop: "max(0.75rem, var(--safe-area-top))" }}
        >
          <button
            type="button"
            onClick={() => navigate("/dashboard")}
            className="flex items-center gap-2 rounded-2xl transition-all duration-300 ease-in-out hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/30 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-teal-400/30 dark:focus-visible:ring-offset-[#0d2228]"
          >
            <BrandLockup size="sm" />
          </button>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              className="flex h-10 w-10 items-center justify-center rounded-2xl border text-[var(--text-secondary)] shadow-sm transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:bg-[var(--surface-highlight)] hover:text-[var(--text-primary)] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/30 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-teal-400/30 dark:focus-visible:ring-offset-[#0d2228]"
              style={headerActionStyle}
              aria-label="Toggle theme"
            >
              {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
            </button>
            <LanguagePicker />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-5">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      <nav
        className="fixed bottom-0 left-0 right-0 z-50 border-t backdrop-blur-xl md:hidden"
        style={bottomNavStyle}
      >
        <div
          className="flex items-center justify-around px-2 pt-2"
          style={{ paddingBottom: "max(0.5rem, var(--safe-area-bottom))" }}
        >
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end
              className="block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/30 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-teal-400/30 dark:focus-visible:ring-offset-[#0d2228]"
            >
              {({ isActive }) => (
                <span
                  className="relative flex min-w-[4.4rem] flex-col items-center justify-center overflow-hidden rounded-2xl border px-3 py-2 transition-all duration-300 ease-in-out active:scale-[0.98] hover:-translate-y-0.5"
                  style={getMobileNavItemStyle(isActive)}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="mobile-active-nav-pill"
                      className="absolute inset-0 rounded-2xl border"
                      style={activeMobilePillStyle}
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                      }}
                    />
                  ) : null}
                  <span className="relative z-10 flex flex-col items-center justify-center">
                    <item.icon size={22} />
                    <span className="mt-1 text-[11px] font-semibold">{item.label}</span>
                  </span>
                </span>
              )}
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
}
