import type { Metadata } from "next";
import HomePageClient from "../components/HomePageClient";

export const metadata: Metadata = {
  title: "Hair Skill Clinic Lahore | Hair Transplant in Gulberg III",
  description: "Hair Skill Clinic in Gulberg III, Lahore: FUE and DHI hair transplants, PRP and hair units led by Dr. Mansoor Ahmad. Book a consultation today.",
  keywords: [
    "Best Hair Transplant Lahore",
    "Hair Transplant Clinic Lahore",
    "Advanced Hair Restoration",
    "Natural Hairline Lahore",
    "Hair Skill Clinic"
  ],
  alternates: {
    canonical: "https://www.hairskill.com",
  },
  openGraph: {
    title: "Hair Skill Clinic Lahore | Hair Transplant in Gulberg III",
    description: "Hair Skill Clinic in Gulberg III, Lahore: FUE and DHI hair transplants, PRP and hair units led by Dr. Mansoor Ahmad. Book a consultation today.",
    url: "https://www.hairskill.com",
    siteName: "Hair Skill Clinic",
    locale: "en_PK",
    type: "website",
    images: [
      {
        url: "https://www.hairskill.com/home/owner1.webp",
        width: 1200,
        height: 630,
        alt: "Lead Hair Transplant Surgeon and Owner of Hair Skill Clinic Lahore",
      },
    ],
  },
};

export default function Page() {
  

  return (
    <>
      
      <HomePageClient />
    </>
  );
}