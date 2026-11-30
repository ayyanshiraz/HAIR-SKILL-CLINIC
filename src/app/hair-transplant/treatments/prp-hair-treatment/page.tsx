import type { Metadata } from "next";
import dynamic from "next/dynamic";

const PrpClient = dynamic(() => import("../../../../components/PrpClient"));

export const metadata: Metadata = {
  title: "PRP Hair Treatment in Lahore: Cost & Sessions | Hair Skill",
  description: "PRP hair treatment in Lahore: how many sessions you need, cost, results timeline and who it suits. Book a scalp check at Hair Skill.",
  keywords: [
    "PRP Hair Treatment Lahore",
    "Platelet Rich Plasma Lahore",
    "PRP Injections for Hair Loss",
    "Stop Hair Shedding Lahore",
    "Hair Skill Clinic Lahore"
  ],
  alternates: {
    canonical: "https://www.hairskill.com/hair-transplant/treatments/prp-hair-treatment",
  },
  openGraph: {
    title: "PRP Hair Treatment in Lahore: Cost & Sessions | Hair Skill",
    description: "PRP hair treatment in Lahore: how many sessions you need, cost, results timeline and who it suits. Book a scalp check at Hair Skill.",
    url: "https://www.hairskill.com/hair-transplant/treatments/prp-hair-treatment",
    siteName: "Hair Skill Clinic",
    locale: "en_PK",
    type: "website",
    images: [
      {
        url: "https://www.hairskill.com/hair-transplant/treatments/8.webp",
        width: 1200,
        height: 630,
        alt: "Medical professional administering precise Platelet-Rich Plasma (PRP) injections at Hair Skill Clinic Lahore",
      },
    ],
  },
};

export default function PrpHairTreatmentPage() {
  return <PrpClient />;
}