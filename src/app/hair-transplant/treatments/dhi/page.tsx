import type { Metadata } from "next";
import dynamic from "next/dynamic";

const DhiClient = dynamic(() => import("../../../../components/DhiClient"));

export const metadata: Metadata = {
  title: "DHI Hair Transplant in Lahore: Cost & Results | Hair Skill",
  description: "DHI hair transplant in Lahore with Choi Implanter Pens: who qualifies, cost, recovery and results. Book a consultation with Dr. Mansoor Ahmad.",
  alternates: {
    canonical: "https://www.hairskill.com/hair-transplant/treatments/dhi",
  },
  openGraph: {
    title: "DHI Hair Transplant in Lahore: Cost & Results | Hair Skill",
    description: "DHI hair transplant in Lahore with Choi Implanter Pens: who qualifies, cost, recovery and results. Book a consultation with Dr. Mansoor Ahmad.",
    url: "https://www.hairskill.com/hair-transplant/treatments/dhi",
    siteName: "Hair Skill Clinic",
    locale: "en_PK",
    type: "website",
    images: [
      {
        url: "https://www.hairskill.com/home/techniques/3.webp",
        width: 1200,
        height: 630,
        alt: "Surgeon holding specialized Choi implanter pen for Direct Hair Implantation DHI at Hair Skill Clinic Lahore",
      },
    ],
  },
};

export default function DhiPage() {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "name": "DHI Hair Transplant in Lahore",
    "description": "Achieve a flawless hairline with an advanced DHI hair transplant in Lahore. We use Choi Implanter Pens for direct implantation and natural angle control.",
    "url": "https://www.hairskill.com/hair-transplant/treatments/dhi",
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
      <DhiClient />
    </>
  );
}``