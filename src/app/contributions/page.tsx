import type { Metadata } from "next";
import { ContributionsClient } from "./contributions-client";

export const metadata: Metadata = {
  title: "My reports",
  description:
    "Review the visit reports you saved on this device during the TRUSTTRIP demo, plus example contributions.",
};

export default function ContributionsPage() {
  return <ContributionsClient />;
}
