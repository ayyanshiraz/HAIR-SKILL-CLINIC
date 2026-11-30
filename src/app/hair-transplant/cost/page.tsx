import CostClient from "../../../components/CostClient";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hair Transplant Cost in Lahore (2026) | Transparent FUE & DHI Prices",
  description: "Understand hair transplant cost in Lahore: FUE and DHI price factors, graft counts and what is included. Get a personal quote after a scalp check.",
  alternates: {
    canonical: "https://www.hairskill.com/hair-transplant/cost",
  },
  openGraph: {
    title: "Hair Transplant Cost in Lahore (2026) | Transparent FUE & DHI Prices",
    description: "Understand hair transplant cost in Lahore: FUE and DHI price factors, graft counts and what is included. Get a personal quote after a scalp check.",
    url: "https://www.hairskill.com/hair-transplant/cost",
    siteName: "Hair Skill Clinic",
    locale: "en_PK",
    type: "website",
    images: [
      {
        url: "https://www.hairskill.com/home/owner1.webp",
        width: 1200,
        height: 630,
        alt: "Hair transplant cost consultation at Hair Skill Clinic Lahore",
      }
    ],
  },
};

export default function CostPage() {
  return <CostClient />;
}