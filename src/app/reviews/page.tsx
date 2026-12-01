import type { Metadata } from "next";
import dynamic from "next/dynamic";

const ReviewsClient = dynamic(() => import("../../components/ReviewsClient"));

export const metadata: Metadata = {
  title: "Best Hair Transplant Reviews in Lahore | Hair Skill",
  description: "Read real 5-star hair transplant reviews and patient success stories in Lahore. Read real hair transplant reviews and patient stories from Hair Skill Clinic Lahore. See results for FUE, DHI and more, then book a consultation.",
  keywords: [
    "Hair Transplant Reviews Lahore",
    "Best FUE Results Lahore",
    "Patient Success Stories",
    "Hair Clinic Reviews",
    "Hair Skill Clinic Lahore"
  ],
  alternates: {
    canonical: "https://www.hairskill.com/reviews",
  },
  openGraph: {
    title: "Best Hair Transplant Reviews in Lahore | Hair Skill",
    description: "Read real 5-star hair transplant reviews and patient success stories in Lahore. Read real hair transplant reviews and patient stories from Hair Skill Clinic Lahore. See results for FUE, DHI and more, then book a consultation.",
    url: "https://www.hairskill.com/reviews",
    siteName: "Hair Skill Clinic",
    locale: "en_PK",
    type: "website",
    images: [
      {
        url: "https://www.hairskill.com/home/owner1.webp",
        width: 1200,
        height: 630,
        alt: "Lead Hair Transplant Surgeon featuring 5-star patient reviews at Hair Skill Clinic Lahore",
      },
    ],
  },
};

export default function ReviewsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    "name": "Hair Skill Clinic",
    "image": "https://www.hairskill.com/home/owner1.webp",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Lahore",
      "addressRegion": "Punjab",
      "addressCountry": "PK"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "1250"
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      <ReviewsClient />
    </>
  );
}