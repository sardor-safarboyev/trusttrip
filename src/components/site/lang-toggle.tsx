"use client";

import { useEffect, useState } from "react";
import {
  DEFAULT_LANG,
  LANG_COOKIE,
  LANG_STORAGE_KEY,
  isLang,
  type Lang,
} from "@/lib/i18n/types";
import { translateDocument, translateSubtree } from "@/lib/i18n/translate-dom";
import { cn } from "@/lib/format";

const LANGS: Array<{ value: Lang; label: string }> = [
  { value: "uz", label: "UZ" },
  { value: "en", label: "EN" },
];

function readStoredLang(): Lang {
  if (typeof window === "undefined") return DEFAULT_LANG;
  const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
  if (isLang(stored)) return stored;
  const cookie = document.cookie
    .split("; ")
    .find((part) => part.startsWith(`${LANG_COOKIE}=`))
    ?.split("=")[1];
  return isLang(cookie) ? cookie : DEFAULT_LANG;
}

export function LangToggle() {
  const [lang, setLang] = useState<Lang>(DEFAULT_LANG);

  useEffect(() => {
    setLang(readStoredLang());
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    translateDocument(lang);

    // Translate nodes that React adds after the first pass (filtered cards,
    // form errors, async results) without watching our own text edits.
    const observer = new MutationObserver((records) => {
      for (const record of records) {
        record.addedNodes.forEach((node) => {
          if (node.nodeType === Node.ELEMENT_NODE || node.nodeType === Node.TEXT_NODE) {
            translateSubtree(node, lang);
          }
        });
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [lang]);

  function choose(next: Lang) {
    setLang(next);
    window.localStorage.setItem(LANG_STORAGE_KEY, next);
    document.cookie = `${LANG_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
  }

  return (
    <div
      role="group"
      aria-label="Language"
      className="inline-flex items-center rounded-full border border-line bg-paper p-0.5"
    >
      {LANGS.map((item) => (
        <button
          key={item.value}
          type="button"
          onClick={() => choose(item.value)}
          aria-pressed={lang === item.value}
          className={cn(
            "rounded-full px-2 py-1 text-[0.64rem] font-bold transition",
            lang === item.value
              ? "bg-ink text-paper-soft"
              : "text-ink-muted hover:text-ink",
          )}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
