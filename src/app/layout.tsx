import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CookieBanner from "@/components/CookieBanner";
import { CartProvider } from "../context/CartContext";
import { Analytics } from "@vercel/analytics/next";
import MobileStickyBar from "@/components/MobileStickyBar";
import MotionProvider from "../components/MotionProvider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "Hair Skill Clinic Lahore | Hair Restoration & Transplant",
    template: "%s",
  },
  description:
    "Hair Skill Clinic, Gulberg III, Lahore: hair transplant, PRP and non-surgical hair systems led by Dr. Mansoor Ahmad. Book a consultation.",
  metadataBase: new URL("https://www.hairskill.com"),
  openGraph: {
    title: "Hair Skill Clinic Lahore | Hair Restoration & Transplant",
    description:
      "Hair restoration clinic in Gulberg III, Lahore, led by Dr. Mansoor Ahmad. Hair transplant, PRP and hair units. Book a consultation.",
    siteName: "Hair Skill Clinic",
    locale: "en_PK",
    type: "website",
    images: [
      {
        url: "https://www.hairskill.com/home/owner1.webp",
        width: 1200,
        height: 630,
        alt: "Hair Skill Clinic Lahore",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const globalSchema = {
    "@context": "https://schema.org",
    "@type": ["MedicalClinic"],
    "@id": "https://www.hairskill.com/#organization",
    name: "Hair Skill Clinic",
    alternateName: "Hair Skill",
    description:
      "Hair Skill Clinic is a hair transplant clinic in Gulberg III, Lahore, offering FUE, DHI and Sapphire FUE hair restoration led by Dr. Mansoor Ahmad.",
    url: "https://www.hairskill.com",
    logo: {
      "@type": "ImageObject",
      url: "https://www.hairskill.com/home/logo.webp",
    },
    image: "https://www.hairskill.com/home/owner1.webp",
    telephone: "+923014923336",
    priceRange: "$$$",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+923014923336",
      contactType: "customer service",
      areaServed: "PK",
      availableLanguage: ["English", "Urdu"],
    },
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Hotel MayFair 1st floor 50-52 E-III Commercial Zone Gulberg III",
      addressLocality: "Lahore",
      addressRegion: "Punjab",
      postalCode: "54660",
      addressCountry: "PK",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "31.5074",
      longitude: "74.3490",
    },
    hasMap: "https://maps.google.com/?q=Hair+Skill+Clinic+Lahore",
    sameAs: [
      "https://www.facebook.com/share/1H7FzSj5Uf/",
      "https://www.instagram.com/hairskillclinic",
      "https://youtube.com/@Hairskillclinic",
      "https://www.tiktok.com/@hair_skill",
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "11:00",
        closes: "20:00",
      },
    ],
    medicalSpecialty: "https://schema.org/Dermatology",
    founder: {
      "@type": "Person",
      "@id": "https://www.hairskill.com/doctors/dr-mansoor-ahmad#person",
      name: "Dr. Mansoor Ahmad",
      jobTitle: "Hair Transplant Surgeon",
      url: "https://www.hairskill.com/doctors/dr-mansoor-ahmad",
      identifier: {
        "@type": "PropertyValue",
        name: "PMDC",
        value: "1535-P",
      },
    },
    availableService: [
      {
        "@type": "MedicalProcedure",
        name: "FUE Hair Transplant",
        procedureType: "https://schema.org/SurgicalProcedure",
      },
      {
        "@type": "MedicalProcedure",
        name: "DHI Hair Transplant",
        procedureType: "https://schema.org/SurgicalProcedure",
      },
    ],
  };

  return (
    <html lang="en-PK">
      <head>
        <meta
          name="google-site-verification"
          content="dua9CfBmUhUJTblfDmVuVVupQ8cV1ccHtmVnW4BRWiQ"
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(globalSchema) }}
        />

        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-ERNEPZWKMR"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag("js", new Date());
            gtag("config", "G-ERNEPZWKMR");
          `}
        </Script>
      </head>
      <body className={inter.className}>
        <Navbar />
        <div className="w-full flex-grow">
          <CartProvider>
            <MotionProvider>
              <main id="main-content">{children}</main>
            </MotionProvider>
          </CartProvider>
        </div>
        <Footer />
        <CookieBanner />
        <Analytics />
        <MobileStickyBar />
      </body>
    </html>
  );
}