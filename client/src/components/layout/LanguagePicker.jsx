import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Globe, Check, ChevronDown } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

const languageLabels = {
  en: {
    short: "EN",
    native: "English",
  },
  hi: {
    short: "\u0939\u093f",
    native: "\u0939\u093f\u0928\u094d\u0926\u0940",
  },
  bn: {
    short: "\u09ac\u09be",
    native: "\u09ac\u09be\u0982\u09b2\u09be",
  },
};

export default function LanguagePicker() {
  const { currentLanguage, setLanguage, availableLanguages } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <motion.button
        onClick={() => setIsOpen((open) => !open)}
        className="flex items-center gap-2 rounded-full border px-3 py-2 shadow-sm transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:bg-[var(--surface-highlight)] hover:shadow-md backdrop-blur-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/30 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-teal-400/30 dark:focus-visible:ring-offset-[#0d2228]"
        style={{
          background: "var(--surface-elevated)",
          borderColor: "var(--glass-border)",
        }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        aria-label="Change language"
        aria-expanded={isOpen}
        aria-haspopup="menu"
      >
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-teal-100 to-sky-100 dark:from-teal-500/16 dark:to-sky-500/16">
          <Globe size={14} className="text-teal-700 dark:text-teal-300" />
        </div>
        <span className="text-sm font-semibold text-[var(--text-primary)]">
          {languageLabels[currentLanguage]?.native || currentLanguage.toUpperCase()}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown size={16} className="text-[var(--text-tertiary)]" />
        </motion.div>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
            />

            <motion.div
              className="absolute right-0 z-50 mt-3 w-56 overflow-hidden rounded-2xl border backdrop-blur-xl shadow-xl"
              style={{
                background: "var(--surface-solid)",
                borderColor: "var(--glass-border)",
                boxShadow: "0 22px 50px -28px rgba(14, 165, 164, 0.28)",
              }}
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              <div className="p-2">
                {availableLanguages.map((language, index) => (
                  <motion.button
                    key={language.code}
                    onClick={() => {
                      setLanguage(language.code);
                      setIsOpen(false);
                    }}
                    className={`group flex w-full items-center justify-between rounded-xl px-4 py-3 text-left transition-all duration-300 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/20 ${
                      currentLanguage === language.code
                        ? "bg-gradient-to-r from-teal-50 to-sky-50 shadow-sm dark:from-teal-500/12 dark:to-sky-500/12"
                        : "hover:bg-[var(--surface-highlight)] hover:shadow-sm"
                    }`}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ x: 2 }}
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--surface-highlight)] text-sm font-bold text-[var(--brand-strong)]">
                        {languageLabels[language.code]?.short ||
                          language.code.toUpperCase()}
                      </span>
                      <div>
                        <div
                          className={`font-semibold ${
                            currentLanguage === language.code
                              ? "text-teal-700 dark:text-teal-300"
                              : "text-[var(--text-primary)]"
                          }`}
                        >
                          {languageLabels[language.code]?.native ||
                            language.nativeName}
                        </div>
                        <div className="text-xs text-[var(--text-tertiary)]">
                          {language.name}
                        </div>
                      </div>
                    </div>
                    {currentLanguage === language.code && (
                      <motion.div
                        className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-r from-teal-700 to-sky-500 shadow-sm"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 500 }}
                      >
                        <Check size={14} className="text-white" />
                      </motion.div>
                    )}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
