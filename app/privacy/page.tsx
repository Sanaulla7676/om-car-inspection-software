import type { Metadata } from "next";
import Link from "next/link";
import { SiteNavigation } from "@/components/site-navigation";
import { SiteFooter } from "@/components/site-footer";
import { SiteEffects } from "@/components/site-effects";

export const metadata: Metadata = {
  title: "Privacy and Enquiry Information",
  description: "Read how the OM Car Inspection public website handles booking enquiries and links to the existing inspection application.",
  alternates: { canonical: "/privacy" }
};

export default function PrivacyPage() {
  return <div className="marketing-site page-fade-in"><SiteEffects/><SiteNavigation/><main className="marketing-main-section"><div className="site-container-v2 privacy-page-content"><p className="eyebrow"><span className="eyebrow-live-dot"/> PRIVACY INFORMATION</p><h1>Privacy and enquiry information</h1><nav className="om-content-toc" aria-label="Table of contents"><h2>On this page</h2><div><a href="#enquiry-data">Booking information</a><a href="#staff-data">Staff reports</a></div></nav><div className="om-utility-hero"><img src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1400&q=80" alt="Inspection report documents"/></div><h2 id="enquiry-data">Booking information</h2><p>The dedicated booking request forms submit the details you enter for the team to review. The homepage enquiry can also prepare a WhatsApp message. A request is not a confirmed appointment.</p><p>When you choose WhatsApp, the information you send is handled by WhatsApp according to its own terms and privacy policy. Share only information needed for your enquiry.</p><h2 id="staff-data">Staff reports</h2><p>The existing inspection software has its own authenticated application routes and data-handling requirements. The staff report builder stores its current draft and saved report history on the current browser or device. Use a backup when you need to retain a report and avoid shared-device access to customer records.</p><div className="om-table-wrap"><table className="om-information-table"><thead><tr><th>Workflow</th><th>Information handling</th></tr></thead><tbody><tr><th scope="row">Booking request</th><td>Submitted for the team to review.</td></tr><tr><th scope="row">WhatsApp</th><td>Handled by WhatsApp when you send the message.</td></tr><tr><th scope="row">Staff report builder</th><td>Local device draft and report history.</td></tr></tbody></table></div><p>Questions about the service or a booking should be raised through the <Link href="/contact">contact and booking page</Link>. This page is general website information and not legal advice.</p></div></main><SiteFooter/></div>;
}
