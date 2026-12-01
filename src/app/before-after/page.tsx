import type { Metadata } from "next";
import dynamic from "next/dynamic";

const BeforeAfterClient = dynamic(() => import("../../components/BeforeAfterClient"));

export const metadata: Metadata = {
  title: "Before & After Hair Transplant Results | Hair Skill",
  description: "View real hair transplant before and after results from Hair Skill Clinic Lahore: natural hairlines and density by technique. Book a consultation.",
  keywords: ["Hair Transplant Results", "Before and After Hair Transplant", "Hair Skill Clinic Patients", "Hair Transplant Pakistan", "FUE Results Lahore"],
  openGraph: {
    title: "Before & After Hair Transplant Results | Hair Skill Clinic",
    description: "Real patients, real transformations. Explore our hair restoration success stories.",
    url: "https://www.hairskill.com/before-after",
    siteName: "Hair Skill Clinic",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://www.hairskill.com/home/before-after/30.webp",
        width: 1200,
        height: 630,
        alt: "Before and After Hair Transplant Results | Hair Skill Clinic Pakistan",
      },
    ],
  },
}; 
//hkhsdk
export default function BeforeAfterPage() {
  return <BeforeAfterClient />;
}