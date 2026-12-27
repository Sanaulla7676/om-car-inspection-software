import type { Metadata } from "next";
import "./globals.css";
import "./marketing.css";
import "./animation-effects.css";
import "./homepage-sections.css";
import "./mobile-editorial.css";
import "./public-ux.css";
import { QueryProvider } from "@/components/query-provider";
import { PwaRegister } from "@/components/pwa-register";
import { Geist } from "next/font/google";


const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const siteUrl = "https://om-car-inspection-software.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "OMCAR | Car Inspection, New Car PDI & Training in Bengaluru",
    template: "%s | OMCAR Car Inspection"
  },
  description: "Enquire about new-car PDI, used-car inspection and practical six-day car inspection training in Bengaluru. Confirm availability, scope and pricing.",
  applicationName: "OMCAR Car Inspection",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "OMCAR Car Inspection",
    title: "OMCAR Car Inspection & PDI Training | Book an Inspection or Learn PDI",
    description: "Car PDI and pre-owned inspections, evidence-led reports, and practical PDI training for aspiring inspectors."
  },
  twitter: {
    card: "summary_large_image",
    title: "OMCAR Car Inspection & PDI Training | Book an Inspection or Learn PDI",
    description: "Structured car condition reviews, evidence-led reporting and practical inspection learning."
  },
  robots: { index: true, follow: true }
};

export default function RootLayout({children}:{children:React.ReactNode}){
  return <html lang="en" className={"font-sans " + geist.variable}><head><link rel="preconnect" href="https://fonts.googleapis.com" /><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" /><link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Poppins:wght@400;500;600;700;800;900&family=Caveat:wght@400;500;600;700&family=DM+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" /></head><body><QueryProvider>{children}<PwaRegister/></QueryProvider></body></html>;
}
