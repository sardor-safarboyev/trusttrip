import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { differenceInDays, differenceInMonths, format } from "date-fns";
import { DEMO_TODAY } from "@/lib/taxonomy";

const UZS_PER_USD = 12_600;

export function cn(...values: ClassValue[]): string {
  return twMerge(clsx(values));
}

export function formatUzs(value: number): string {
  return `${new Intl.NumberFormat("en-US").format(value)} UZS`;
}

export function approxUsd(value: number): string {
  return `≈ $${Math.round(value / UZS_PER_USD)}`;
}

export function formatPrice(value: number, unit: "night" | "person" = "night"): string {
  return `${formatUzs(value)} / ${unit}`;
}

function atNoon(date: string): Date {
  return new Date(`${date}T12:00:00Z`);
}

export function formatDate(date: string): string {
  return format(atNoon(date), "d MMM yyyy");
}

export function formatShortDate(date: string): string {
  return format(atNoon(date), "d MMM");
}

export function formatMonth(date: string): string {
  return format(atNoon(date), "MMMM yyyy");
}

export function formatMonthShort(date: string): string {
  return format(atNoon(date), "MMM yyyy");
}

export function evidenceAge(date: string): string {
  const days = Math.max(0, differenceInDays(DEMO_TODAY, atNoon(date)));
  if (days < 1) return "today";
  if (days < 21) return `${days} day${days === 1 ? "" : "s"} old`;
  const months = Math.max(1, differenceInMonths(DEMO_TODAY, atNoon(date)));
  if (months < 12) return `${months} month${months === 1 ? "" : "s"} old`;
  const years = Math.floor(months / 12);
  const remainder = months % 12;
  return `${years} year${years === 1 ? "" : "s"}${remainder ? ` ${remainder} mo` : ""} old`;
}

export function daysSince(date: string): number {
  return Math.max(0, differenceInDays(DEMO_TODAY, atNoon(date)));
}

export function pluralize(count: number, singular: string, plural = `${singular}s`): string {
  return `${count} ${count === 1 ? singular : plural}`;
}

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export function ratingLabel(rating: number): string {
  if (rating >= 4.5) return "Exceptional";
  if (rating >= 4) return "Very good";
  if (rating >= 3.5) return "Good";
  if (rating >= 3) return "Mixed";
  return "Below expectations";
}

export function compactNumber(value: number): string {
  return new Intl.NumberFormat("en-US", { notation: "compact" }).format(value);
}
