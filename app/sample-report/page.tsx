import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Camera, CheckCircle2, ClipboardCheck, FileText, ShieldCheck } from "lucide-react";
import { SiteNavigation } from "@/components/site-navigation";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = { title: "Vehicle Inspection Report Sample", description: "Review an illustrative vehicle condition report with photo evidence, vehicle details, status and conclusion.", alternates: { canonical: "/sample-report" } };

const findings = [
  { severity: "MODERATE", title: "Example paint-finish variation", section: "Exterior panels", detail: "A real inspector would record the exact panel, observation, limits of the check and any recommended follow-up." },
  { severity: "MINOR", title: "Example tyre-wear observation", section: "Tyres and wheels", detail: "A real report would include measured tread depth where available and a clear photo of the relevant tyre." },
  { severity: "PASS", title: "Example cabin-control check", section: "Interior and controls", detail: "A real report would identify which controls were tested and note anything that could not be verified." },
];

export default function SampleReportPage() {
  return <div className="marketing-site sample-report-page">
    <SiteNavigation />
    <main className="sample-report-main">
      <section className="sample-report-intro">
        <p className="om-home-eyebrow"><span /> REPORT FORMAT PREVIEW</p>
        <h1>See how an inspection report should explain its findings.</h1>
        <p>This is an illustrative layout showing the type of information a structured car report can contain. It is not a real inspection, customer record, score or claim about an inspected car.</p>
        <div className="sample-report-actions">
          <Link href="/book-inspection" className="om-home-button om-home-button-primary">Request a car inspection <ArrowRight size={16}/></Link>
          <Link href="/masterclass" className="om-home-button om-home-button-secondary">Learn how to inspect <ArrowRight size={16}/></Link>
        </div>
      </section>

      <div className="om-utility-hero"><img src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1400&q=85" alt="Report documentation" loading="eager" /></div>
      <nav className="om-content-toc" aria-label="Table of contents"><h2>On this page</h2><div><a href="#report-reading">Reading the report</a><a href="#sample-report-title">Illustrative report</a></div></nav>
      <section className="om-reference-section" aria-labelledby="report-reading"><h2 id="report-reading">How to read a vehicle condition report</h2><p>A report starts with the inspected vehicle's identity, inspection date and reference so the observations can be connected to the right car. A photograph of the actual vehicle provides overall context before individual evidence is grouped by area.</p><p>Read the overview and each recorded status, then examine the photos and descriptions of the specific finding. An uninspected area remains unverified rather than being counted as a passed check. Use the evidence, written observations and scope together to interpret the result.</p><p>The illustrative findings below explain a report format only; they are not a customer's vehicle record. For questions about a car you plan to buy or accept, review the <Link href="/services/new-car-pdi">new-car PDI</Link> or <Link href="/services/used-car-inspection">used-car inspection service</Link>.</p><div className="om-table-wrap"><table className="om-information-table"><thead><tr><th>Report section</th><th>Purpose</th></tr></thead><tbody><tr><th scope="row">Vehicle details</th><td>Identity, date and report reference</td></tr><tr><th scope="row">Photographs</th><td>Context and evidence for specific observations</td></tr><tr><th scope="row">Conclusion</th><td>Recorded result and limitations</td></tr></tbody></table></div></section>
      <section className="sample-report-document" aria-labelledby="sample-report-title">
        <div className="sample-report-warning"><ShieldCheck size={16}/> DEMONSTRATION DATA ONLY · NOT A CUSTOMER REPORT</div>
        <header className="sample-report-doc-header">
          <div><p>OMKAR CAR INSPECTION</p><h2 id="sample-report-title">Car condition report</h2><span>Illustrative example · Report version 1</span></div>
          <div className="sample-report-doc-mark"><FileText size={25}/><b>SAMPLE</b></div>
        </header>
        <div className="sample-report-meta-grid">
          <div><span>Car</span><b>Example car · details masked</b></div>
          <div><span>Registration</span><b>XX 00 XX 0000 (example)</b></div>
          <div><span>Inspection type</span><b>Pre-purchase inspection</b></div>
          <div><span>Report status</span><b>Illustrative, not issued</b></div>
        </div>
        <div className="sample-report-score-row">
          <div className="sample-report-score"><strong>86</strong><span>/ 100</span><small>Example score only</small></div>
          <div><b>Example condition summary</b><p>A real report should summarise observed condition, significant findings, the agreed inspection scope and any limitations. A score never replaces the individual findings.</p></div>
        </div>
        <div className="sample-report-section-heading"><ClipboardCheck size={18}/><h3>Example findings</h3></div>
        <div className="sample-report-findings">
          {findings.map((finding) => <article key={finding.title}>
            <div className={"sample-report-severity sample-report-severity-"+finding.severity.toLowerCase()}>{finding.severity}</div>
            <div><span>{finding.section}</span><h4>{finding.title}</h4><p>{finding.detail}</p></div>
          </article>)}
        </div>
        <div className="sample-report-section-heading"><Camera size={18}/><h3>Photo evidence standard</h3></div>
        <div className="sample-report-evidence-grid">
          <div><span><Camera size={24}/></span><b>Context photo</b><p>Shows where the observation is located on the car.</p></div>
          <div><span><Camera size={24}/></span><b>Detail photo</b><p>Shows the relevant detail clearly enough to review.</p></div>
          <div><span><FileText size={24}/></span><b>Finding reference</b><p>Connects the evidence to the report finding and next step.</p></div>
        </div>
        <p className="sample-report-disclaimer">This page contains demonstration content only. No real car has been assessed for this example. Actual reports must be based on an authorised inspection, with evidence captured by the inspection team and limitations stated honestly.</p>
      </section>
      <section className="sample-report-bottom-cta">
        <CheckCircle2 size={22}/>
        <div><h2>Need a real inspection report?</h2><p>Share the car details and location. The team will confirm scope, availability and pricing before the appointment is final.</p></div>
        <Link href="/book-inspection" className="om-home-button om-home-button-primary">Request inspection <ArrowRight size={16}/></Link>
      </section>
    </main>
    <SiteFooter />
  </div>;
}
