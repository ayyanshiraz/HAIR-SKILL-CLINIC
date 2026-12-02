import type { Metadata } from "next";
import dynamic from "next/dynamic";

const SterilizationClient = dynamic(() => import("../../../components/SterilizationClient"));

export const metadata: Metadata = {
  title: "Sterilization & Hygiene Standards Lahore | Hair Skill",
  description: "Explore our strict sterilization and hygiene protocols in Lahore. We ensure complete infection control through advanced autoclaves.",
  keywords: [
    "Sterilization Protocols Lahore",
    "Surgical Hygiene Standards",
    "Autoclave Infection Control",
    "Bowie Dick Testing",
    "Hair Skill Clinic Lahore"
  ],
  alternates: {
    canonical: "https://www.hairskill.com/patient-guide/sterilization",
  },
  openGraph: {
    title: "Sterilization & Hygiene Standards Lahore | Hair Skill",
    description: "Explore our strict sterilization and hygiene protocols in Lahore. We ensure complete infection control through advanced autoclaves.",
    url: "https://www.hairskill.com/patient-guide/sterilization",
    siteName: "Hair Skill Clinic",
    locale: "en_PK",
    type: "article",
    images: [
      {
        url: "https://www.hairskill.com/patient-guide/1.webp",
        width: 1200,
        height: 630,
        alt: "Autoclave device measuring barometric steam pressure for strict surgical sterilization at Hair Skill Clinic Lahore",
      },
    ],
  },
};

export default function SterilizationPage() {
  // Combined MedicalWebPage and Article structured data for sterilization and hygiene guide
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["MedicalWebPage", "Article"],
    "headline": "Sterilization & Hygiene Standards in Lahore",
    "name": "Sterilization & Hygiene Standards",
    "description": "Explore our strict sterilization and hygiene protocols in Lahore. We ensure complete infection control through advanced autoclaves.",
    "url": "https://www.hairskill.com/patient-guide/sterilization",
    "image": "https://www.hairskill.com/patient-guide/1.webp",
    "datePublished": "2026-01-15T00:00:00+05:00",
    "dateModified": "2026-11-19T00:00:00+05:00",
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": "https://www.hairskill.com/patient-guide/sterilization"
    },
    "author": {
      "@type": "Person",
      "name": "Dr. Mansoor Ahmad",
      "jobTitle": "Lead Hair Transplant Surgeon",
      "url": "https://www.hairskill.com"
    },
    "publisher": { "@id": "https://www.hairskill.com/#organization" },
    "about": {
      "@type": "MedicalSpecialty",
      "name": "Infection Control"
    },
    "provider": { "@id": "https://www.hairskill.com/#organization" }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SterilizationClient />
    </>
  );
}