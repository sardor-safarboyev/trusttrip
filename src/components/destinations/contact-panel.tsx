"use client";

import { useState } from "react";
import { Check, Copy, Mail, MessageCircle, Phone, Globe } from "lucide-react";
import type { VenueContact } from "@/lib/types";
import { cn } from "@/lib/format";

const items = [
  { key: "phone" as const, label: "Phone", icon: Phone },
  { key: "email" as const, label: "Email", icon: Mail },
  { key: "telegram" as const, label: "Telegram", icon: MessageCircle },
  { key: "website" as const, label: "Website", icon: Globe },
];

export function ContactPanel({
  contact,
  keys,
}: {
  contact: VenueContact;
  keys?: Array<(typeof items)[number]["key"]>;
}) {
  const [copied, setCopied] = useState<string | null>(null);

  async function copy(key: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(key);
      window.setTimeout(() => setCopied(null), 1600);
    } catch {
      setCopied(null);
    }
  }

  return (
    <ul className="space-y-1.5">
      {items.map((item) => {
        if (keys && !keys.includes(item.key)) return null;
        const value = contact[item.key];
        if (!value) return null;
        return (
          <li
            key={item.key}
            className="flex items-center gap-2 rounded-lg border border-line/70 bg-paper px-2.5 py-2"
          >
            <item.icon className="size-3.5 shrink-0 text-ink-muted" aria-hidden="true" />
            <span className="min-w-0 flex-1">
              <span className="block text-[0.56rem] font-bold uppercase tracking-[0.1em] text-ink-muted">
                {item.label}
              </span>
              <span className="block truncate text-[0.72rem] font-semibold text-ink-soft">
                {value}
              </span>
            </span>
            <button
              type="button"
              onClick={() => copy(item.key, value)}
              aria-label={`Copy ${item.label}`}
              className={cn(
                "flex size-7 shrink-0 items-center justify-center rounded-md border border-line text-ink-muted transition hover:border-lake hover:text-lake",
                copied === item.key && "border-positive text-positive",
              )}
            >
              {copied === item.key ? (
                <Check className="size-3.5" aria-hidden="true" />
              ) : (
                <Copy className="size-3.5" aria-hidden="true" />
              )}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
