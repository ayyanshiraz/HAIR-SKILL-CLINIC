import type { Metadata } from "next";
import dynamic from "next/dynamic";

const HairTransplantClient = dynamic(() => import("../../components/HairTransplantClient"));

export const metadata: Metadata = {
  title: "Hair Transplant in Lahore: FUE, DHI & Unshaven | Hair Skill",
  description: "Compare FUE, DHI and unshaven hair transplant in Lahore, with graft planning, recovery timelines and costs. Book a surgeon-led consultation.",
  keywords: [
    "Best Hair Transplant Lahore",
    "FUE Hair Transplant Lahore",
    "DHI Implantation Lahore",
    "Hair Restoration Clinic Lahore",
    "Unshaven Hair Transplant"
  ],
  alternates: {
    canonical: "https://www.hairskill.com/hair-transplant",
  },
  openGraph: {
    title: "Hair Transplant in Lahore: FUE, DHI & Unshaven | Hair Skill",
    description: "Compare FUE, DHI and unshaven hair transplant in Lahore, with graft planning, recovery timelines and costs. Book a surgeon-led consultation.",
    url: "https://www.hairskill.com/hair-transplant",
    siteName: "Hair Skill Clinic",
    locale: "en_PK",
    type: "website",
    images: [
      {
        url: "https://www.hairskill.com/hair-transplant/treatments/13.webp",
        width: 1200,
        height: 630,
        alt: "Surgeon performing FUE hair transplant extraction at Hair Skill Clinic Lahore",
      },
    ],
  },
};

export default function HairTransplantPage() {
  // Page-specific schema for the Hub Page
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "name": "Hair Transplant Services",
    "description": "Comprehensive hair transplant treatments and advanced techniques at Hair Skill Clinic.",
    "url": "https://www.hairskill.com/hair-transplant",
    "provider": {
      "@type": "MedicalClinic",
      "name": "Hair Skill Clinic",
      "address": "Lahore, Pakistan"
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
      <HairTransplantClient />
    </>
  );
}