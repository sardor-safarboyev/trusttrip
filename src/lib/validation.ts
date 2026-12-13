import { z } from "zod";
import { OBSERVED_STATUSES, TRIP_TYPES } from "@/lib/types";

const isoDate = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Use a valid date")
  .refine((value) => {
    const date = new Date(`${value}T12:00:00Z`);
    return !Number.isNaN(date.getTime());
  }, "Use a valid date")
  .refine((value) => new Date(`${value}T12:00:00Z`) <= new Date(), "The visit cannot be in the future")
  .refine((value) => {
    const date = new Date(`${value}T12:00:00Z`);
    const threeYearsAgo = new Date();
    threeYearsAgo.setFullYear(threeYearsAgo.getFullYear() - 3);
    return date >= threeYearsAgo;
  }, "Please report visits from the last three years");

export const facilityUpdateSchema = z.object({
  facilityId: z.string().min(1),
  status: z.enum(OBSERVED_STATUSES),
  note: z.string().trim().max(240, "Keep notes under 240 characters").optional(),
});

export const reportFormSchema = z.object({
  destinationId: z.string().min(1, "Choose the place you visited"),
  authorName: z
    .string()
    .trim()
    .min(2, "Add at least 2 characters")
    .max(60, "Keep this under 60 characters"),
  visitedAt: isoDate,
  tripType: z.enum(TRIP_TYPES),
  facilityUpdates: z
    .array(facilityUpdateSchema)
    .min(1, "Add a condition for at least one facility"),
  rating: z
    .number()
    .int("Choose an overall rating")
    .min(1, "Choose an overall rating")
    .max(5, "Ratings run from 1 to 5"),
  notes: z
    .string()
    .trim()
    .min(20, "Add at least 20 characters so others understand the context")
    .max(1200, "Keep your report under 1,200 characters"),
  consent: z
    .boolean()
    .refine((value) => value, "Please confirm this is your own honest account"),
});

export type ReportFormValues = z.infer<typeof reportFormSchema>;

export const reportStepSchemas = {
  1: reportFormSchema.pick({
    destinationId: true,
    authorName: true,
    visitedAt: true,
    tripType: true,
  }),
  2: reportFormSchema.pick({ facilityUpdates: true }),
  3: reportFormSchema.pick({ rating: true, notes: true, consent: true }),
} as const;

export const venueProfileSchema = z.object({
  description: z
    .string()
    .trim()
    .min(60, "Write at least 60 characters")
    .max(1400, "Keep the description under 1,400 characters"),
  priceFrom: z.coerce
    .number()
    .int("Use a whole number")
    .min(50_000, "Minimum is 50,000 UZS")
    .max(50_000_000, "Maximum is 50,000,000 UZS"),
  checkIn: z
    .string()
    .trim()
    .regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Use a 24-hour time, e.g. 14:00"),
  checkOut: z
    .string()
    .trim()
    .regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Use a 24-hour time, e.g. 12:00"),
  phone: z.string().trim().min(7, "Add a reachable phone number"),
  email: z.email("Use a valid email address"),
  telegram: z
    .string()
    .trim()
    .max(64, "Keep this under 64 characters")
    .optional()
    .or(z.literal("")),
  website: z
    .url("Use a full URL, including https://")
    .optional()
    .or(z.literal("")),
});

export type VenueProfileValues = z.infer<typeof venueProfileSchema>;

export const venueClaimUpdateSchema = z.object({
  status: z.enum(["provided", "seasonal", "removed"]),
  note: z.string().trim().max(240).optional(),
});

export const visualAnalysisRequestSchema = z.object({
  comparingId: z.string().min(1),
  advertisedSrc: z.string().min(1),
  realitySrc: z.string().min(1),
  context: z.string().max(500).optional(),
});
