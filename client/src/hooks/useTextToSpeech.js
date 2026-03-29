import { useState, useCallback, useEffect, useRef } from "react";
import { useLanguage } from "../context/LanguageContext";

const HUMAN_LIKE_VOICE_PATTERNS = [
  /neural/i,
  /natural/i,
  /premium/i,
  /enhanced/i,
  /wavenet/i,
  /google/i,
  /microsoft/i,
  /aria/i,
  /jenny/i,
  /guy/i,
  /heera/i,
  /ravi/i,
  /libby/i,
  /davis/i,
  /sara/i,
  /sonia/i,
  /natasha/i,
];

const ROBOTIC_VOICE_PATTERNS = [/espeak/i, /festival/i, /compact/i, /pico/i];

export function useTextToSpeech() {
  const { speechLocale } = useLanguage();
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [voices, setVoices] = useState([]);
  const utteranceRef = useRef(null);
  const utteranceIdRef = useRef(0);

  const isSupported =
    typeof window !== "undefined" && "speechSynthesis" in window;

  useEffect(() => {
    if (!isSupported) {
      return undefined;
    }

    const updateVoices = () => {
      setVoices(window.speechSynthesis.getVoices());
    };

    updateVoices();
    window.speechSynthesis.addEventListener("voiceschanged", updateVoices);

    return () => {
      window.speechSynthesis.removeEventListener("voiceschanged", updateVoices);
    };
  }, [isSupported]);

  const selectPreferredVoice = useCallback(
    (requestedLanguage, preferredVoiceName) => {
      if (!voices.length) {
        return null;
      }

      const baseLanguage = requestedLanguage.split("-")[0];
      const scoreVoice = (voice) => {
        let score = 0;
        const metadata = `${voice.name} ${voice.voiceURI}`;

        if (preferredVoiceName && voice.name === preferredVoiceName) {
          score += 200;
        }

        if (voice.lang === requestedLanguage) {
          score += 120;
        } else if (voice.lang?.startsWith(`${baseLanguage}-`)) {
          score += 90;
        } else if (voice.lang?.startsWith(baseLanguage)) {
          score += 72;
        }

        if (voice.localService) {
          score += 18;
        }

        if (voice.default) {
          score += 12;
        }

        HUMAN_LIKE_VOICE_PATTERNS.forEach((pattern) => {
          if (pattern.test(metadata)) {
            score += 28;
          }
        });

        ROBOTIC_VOICE_PATTERNS.forEach((pattern) => {
          if (pattern.test(metadata)) {
            score -= 40;
          }
        });

        return score;
      };

      return [...voices].sort((leftVoice, rightVoice) => {
        return scoreVoice(rightVoice) - scoreVoice(leftVoice);
      })[0];
    },
    [voices],
  );

  const speak = useCallback(
    (text, options = {}) => {
      const normalizedText = text?.trim();

      if (!normalizedText) {
        return false;
      }

      if (!isSupported) {
        console.warn("Speech synthesis not supported");
        return false;
      }

      utteranceIdRef.current += 1;
      const utteranceId = utteranceIdRef.current;

      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(normalizedText);
      utteranceRef.current = utterance;

      utterance.lang = options.lang || speechLocale;
      utterance.rate = options.rate ?? 0.92;
      utterance.pitch = options.pitch ?? 1;
      utterance.volume = options.volume ?? 1;

      const selectedVoice = selectPreferredVoice(
        utterance.lang,
        options.voiceName,
      );

      if (selectedVoice) {
        utterance.voice = selectedVoice;
        utterance.lang = selectedVoice.lang || utterance.lang;
      }

      utterance.onstart = () => {
        if (utteranceIdRef.current !== utteranceId) {
          return;
        }

        setIsSpeaking(true);
        setIsPaused(false);
        options.onStart?.(selectedVoice);
      };

      utterance.onpause = () => {
        if (utteranceIdRef.current !== utteranceId) {
          return;
        }

        setIsPaused(true);
        options.onPause?.();
      };

      utterance.onresume = () => {
        if (utteranceIdRef.current !== utteranceId) {
          return;
        }

        setIsPaused(false);
        options.onResume?.();
      };

      utterance.onend = () => {
        if (utteranceIdRef.current !== utteranceId) {
          return;
        }

        utteranceRef.current = null;
        setIsSpeaking(false);
        setIsPaused(false);
        options.onEnd?.();
      };

      utterance.onerror = (event) => {
        if (utteranceIdRef.current !== utteranceId) {
          return;
        }

        utteranceRef.current = null;
        setIsSpeaking(false);
        setIsPaused(false);
        options.onError?.(event);
      };

      window.speechSynthesis.speak(utterance);

      return true;
    },
    [isSupported, selectPreferredVoice, speechLocale],
  );

  const stop = useCallback(() => {
    if (isSupported) {
      utteranceIdRef.current += 1;
      window.speechSynthesis.cancel();
      utteranceRef.current = null;
      setIsSpeaking(false);
      setIsPaused(false);
    }
  }, [isSupported]);

  const pause = useCallback(() => {
    if (isSupported && window.speechSynthesis.speaking) {
      window.speechSynthesis.pause();
      setIsPaused(true);
    }
  }, [isSupported]);

  const resume = useCallback(() => {
    if (isSupported && window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      setIsPaused(false);
    }
  }, [isSupported]);

  return {
    isSpeaking,
    isPaused,
    isSupported,
    speak,
    stop,
    pause,
    resume,
  };
}
