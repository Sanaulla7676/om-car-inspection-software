import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { MarketingPageContent } from "@/lib/marketing-content";
import { SiteNavigation } from "@/components/site-navigation";
import { SiteFooter } from "@/components/site-footer";
import { SiteEffects } from "@/components/site-effects";
import { ScrollMotion } from "@/components/scroll-motion";

export function MarketingIndexPage({ kind, pages }: { kind: "service" | "guide"; pages: MarketingPageContent[] }) {
  const isGuide = kind === "guide";
  return (
    <div className="marketing-site page-fade-in om-index-page">
      <SiteEffects />
      <ScrollMotion />
      <SiteNavigation />
      <main>
        <section className="marketing-index-hero">
          <div className="marketing-hero-content">
            <p className="eyebrow eyebrow-on-dark"><span className="eyebrow-live-dot" /> {isGuide ? "KNOWLEDGE LIBRARY" : "INSPECTION SERVICES"}</p>
            <h1>{isGuide ? "Learn what to check." : "Choose the right inspection."}<span>{isGuide ? "Understand what it can prove." : "Know the scope before you book."}</span></h1>
            <p>{isGuide ? "Practical car inspection guides on condition checks, PDI, photos, diagnostics, reports and the limits of a visual assessment." : "Separate service pages explain the purpose, typical checks and limitations of each option. The final scope, availability and fees are confirmed before booking."}</p>
            <div className="marketing-hero-actions"><Link href={isGuide ? "/services" : "/book-inspection"} className="site-button-v2 button-bright">{isGuide ? "Explore inspection services" : "Request a booking"} <ArrowRight size={15} /></Link>{isGuide && <Link href="/masterclass" className="site-button-v2 button-glass">Learn inspection skills <ArrowRight size={15} /></Link>}</div>
          </div>
          <div className="marketing-page-hero-photo marketing-index-hero-photo" data-gsap-page-expand>
            <img
              src={isGuide
                ? "https://imgd-ct.aeplcdn.com/1056x660/n/cw/ec/40087/thar-exterior-right-front-three-quarter-37.jpeg?isig=0&q=80"
                : "https://htcms-prod-images.s3.ap-south-1.amazonaws.com/htmobile1/hyundai_new-verna/images/colours_hyundai-verna_titan-grey_1920x1033.jpg"}
              alt={isGuide ? "Car inspection coaching in a workshop" : "Luxury SUV in a bright showroom"}
              fetchPriority="high"
            />
            <div className="marketing-page-photo-label"><span>{isGuide ? "PRACTICAL INSPECTION LEARNING" : "CAR PDI & INSPECTION"}</span><b>{isGuide ? "Learn the method" : "Choose the right inspection"}</b></div>
          </div>
        </section>
        <nav className="om-content-toc site-container-v2" aria-label="Table of contents"><h2>On this page</h2><div><a href="#choose-intent">How to choose</a><a href="#available-topics">Available {isGuide ? "guides" : "services"}</a></div></nav>
        <section className="marketing-main-section om-reference-section" aria-labelledby="choose-intent">
          <div className="site-container-v2">
            <h2 id="choose-intent">{isGuide ? "Find the guide for your question" : "Choose an inspection for your situation"}</h2>
            <p>{isGuide ? "Start with the reason you need information: preparing for delivery, understanding visible defects or reviewing a report. The guides describe what evidence can support and where a condition may require a separate technical examination. Use them to build questions for the seller, dealer or qualified professional rather than relying on generic conclusions about a car." : "A new-car pre-delivery inspection focuses on agreed visible condition and delivery-related checks before handover. A used-car or pre-purchase assessment instead helps organise observations that may affect a buying decision. Choose the service according to the timing, the vehicle and what you need to clarify rather than assuming every inspection has the same scope."}</p>
            <p>{isGuide ? "Read the specific guide for the component or process you want to understand; then follow the relevant service link if you need an actual vehicle assessment. A visual observation does not establish a complete repair history, internal mechanical condition or future reliability." : "For an enquiry in Bengaluru, share the car details, location, preferred date and known concerns. Confirm availability, actual scope, access, deliverables and fees before treating an appointment as booked. A structured report records actual observations and identifies limitations or questions that need further investigation."}</p>
            <p>{isGuide ? "If your goal is to learn the inspection process hands-on, the six-day masterclass has a separate learning outline. Confirm practical arrangements, trainer details and fees before enrolling." : "Diagnostics, fleet reviews, dealer support and reporting-related requests have their own requirements. The pages below explain the purpose of each service; contact the team if you are unsure which option fits your intended decision."}</p>
            <div className="om-table-wrap"><table className="om-information-table"><thead><tr><th>Your goal</th><th>Start here</th></tr></thead><tbody>
              <tr><th scope="row">Taking a new car</th><td><Link href={isGuide ? "/guides/new-car-pdi-checklist" : "/services/new-car-pdi"}>New-car PDI</Link></td></tr>
              <tr><th scope="row">Buying a pre-owned car</th><td><Link href={isGuide ? "/guides/used-car-inspection-checklist" : "/services/used-car-inspection"}>Used-car inspection</Link></td></tr>
              <tr><th scope="row">Understand the findings</th><td><Link href={isGuide ? "/guides/what-goes-in-inspection-report" : "/services/inspection-report"}>Inspection reports</Link></td></tr>
              <tr><th scope="row">Learn the method</th><td><Link href="/masterclass">Six-day training</Link></td></tr>
            </tbody></table></div>
          </div>
        </section>
        <section className="marketing-index-section" id="available-topics">
          <div className="site-container-v2">
            <div className="marketing-index-grid">
              {pages.map((page, index) => <article key={page.slug} className="marketing-index-card site-spotlight" data-gsap-reveal data-reveal-delay={(index % 6) * 45}>
                
                <h2>{page.title}</h2>
                <p>{page.intro}</p>
                <Link href={((isGuide ? "/guides/" : "/services/") + page.slug) as any} className="index-card-link">Read details <ArrowRight size={14} /></Link>
              </article>)}
            </div>
            {pages.length === 0 && <div className="marketing-empty-state">Content is being prepared.</div>}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
