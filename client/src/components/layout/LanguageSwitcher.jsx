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

export default function LanguageSwitcher() {
  const { currentLanguage, setLanguage, availableLanguages } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  const currentLang = availableLanguages.find(
    (l) => l.code === currentLanguage,
  );

  const langFlags = {
    en: "🇬🇧",
    hi: "🇮🇳",
    bn: "🇮🇳",
  };

  return (
    <div className="relative">
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 rounded-full bg-white/76 dark:bg-[#0d222c]/80
                   hover:bg-white dark:hover:bg-[#12313d] transition-all duration-300
                   border border-white/55 dark:border-[#2e5561]/35 shadow-sm hover:shadow-md backdrop-blur-xl"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        aria-label="Change language"
      >
        <div
          className="w-7 h-7 rounded-full bg-gradient-to-br from-teal-100 dark:from-teal-500/16 to-sky-100 dark:to-sky-500/16
                        flex items-center justify-center"
        >
          <Globe size={14} className="text-teal-700 dark:text-teal-300" />
        </div>
        <span className="text-sm font-semibold text-[var(--text-primary)]">
          {currentLang?.nativeName}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown size={16} className="text-gray-400 dark:text-gray-500" />
        </motion.div>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
            />

            {/* Dropdown */}
            <motion.div
              className="absolute right-0 mt-3 w-56 bg-white/94 dark:bg-[#0d222c]/94 backdrop-blur-xl rounded-2xl
                            shadow-xl shadow-slate-200/40 dark:shadow-black/30 border border-white/55 dark:border-[#2e5561]/35 z-50 overflow-hidden"
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              <div className="p-2">
                {availableLanguages.map((lang, index) => (
                  <motion.button
                    key={lang.code}
                    onClick={() => {
                      setLanguage(lang.code);
                      setIsOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-left
                                transition-all duration-200 group ${
                                  currentLanguage === lang.code
                                    ? "bg-gradient-to-r from-teal-50 dark:from-teal-500/12 to-sky-50 dark:to-sky-500/12 shadow-sm"
                                    : "hover:bg-slate-50 dark:hover:bg-[#12313d]"
                                }`}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ x: 4 }}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{langFlags[lang.code]}</span>
                      <div>
                        <div
                          className={`font-semibold ${currentLanguage === lang.code ? "text-teal-700 dark:text-teal-300" : "text-[var(--text-primary)]"}`}
                        >
                          {lang.nativeName}
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">{lang.name}</div>
                      </div>
                    </div>
                    {currentLanguage === lang.code && (
                      <motion.div
                        className="w-6 h-6 rounded-full bg-gradient-to-r from-teal-700 to-sky-500
                                      flex items-center justify-center shadow-sm"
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
