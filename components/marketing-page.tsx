import Link from "next/link";

import type { MarketingPageContent } from "@/lib/marketing-content";
import { servicePages, guidePages } from "@/lib/marketing-content";
import { editorial, guideEditorial } from "@/lib/marketing-editorial";
import { SiteNavigation } from "@/components/site-navigation";
import { SiteFooter } from "@/components/site-footer";
import { SiteEffects } from "@/components/site-effects";
import { ScrollMotion } from "@/components/scroll-motion";
import { CoachingInquiryForm } from "@/components/coaching-inquiry-form";
import { TrainingCurriculum } from "@/components/training-curriculum";
import { PdiTrainingHeroAnimation } from "@/components/pdi-training-hero-animation";

const trainingDays = [
  ["DAY 01", "Inspection workflow and safety", "Car identity, scope, safe work habits and the order of checks."],
  ["DAY 02", "Exterior and body condition", "Panels, paint, glass, lights, tyres, wheels and visible condition clues."],
  ["DAY 03", "Engine-bay observations", "Safe visual checks, accessible fluids, hoses, belts and signs that need follow-up."],
  ["DAY 04", "Cabin and diagnostic basics", "Interior controls, warning lamps and the context behind OBD codes."],
  ["DAY 05", "Road test and report writing", "Authorised road-test observations, evidence photos, severity and clear reporting."],
  ["DAY 06", "Guided practice and business readiness", "Review a supervised inspection, practise customer-ready reporting and discuss the fundamentals of offering an inspection service."]
];

export function MarketingPage({ content }: { content: MarketingPageContent }) {
  const isGuide = content.kind === "guide";
  const isMasterclass = content.slug === "masterclass";
  const extra = editorial[content.slug];
  const guideExtra = guideEditorial[content.slug];
  const paragraphs = extra ? [extra.read, extra.action] : guideExtra ?? [];
  const isStatic = content.kind === "static";
  const actionLabel = isMasterclass ? "Training enquiry" : isGuide ? "Ask about an inspection" : "Request an inspection";
  const bookingTypes: Record<string, [string, string]> = {
    "new-car-pdi": ["New car PDI", "Book New Car PDI"],
    "used-car-inspection": ["Used car inspection", "Book Used Car Inspection"],
    "used-car-pdi": ["Used-car PDI", "Book Used Car PDI"],
    "pre-purchase-inspection": ["Pre-purchase inspection", "Book Pre-Purchase Inspection"],
    "car-diagnostics": ["Diagnostic assessment", "Enquire About Diagnostics"],
    "fleet-car-inspection": ["Fleet / dealer support", "Enquire About Fleet Inspection"],
    "dealer-inspection-support": ["Fleet / dealer support", "Enquire About Dealer Support"],
  };
  const selectedBooking = bookingTypes[content.slug];
  const primaryPath = selectedBooking ? "/book-inspection?type=" + encodeURIComponent(selectedBooking[0]) : content.slug === "inspection-report" ? "/sample-report" : content.slug === "contact" ? "https://wa.me/918880339999" : (content.primaryHref || "/book-inspection").replace("/services/vehicle-diagnostics", "/services/car-diagnostics").replace("/services/fleet-vehicle-inspection", "/services/fleet-car-inspection").replace("/services/vehicle-condition-assessment", "/services/car-condition-assessment");
  const primaryLabel = selectedBooking?.[1] || (content.slug === "inspection-report" ? "View Sample Report" : content.slug === "contact" ? "WhatsApp Enquiry" : isMasterclass ? "Enquire About Training" : content.primaryLabel || actionLabel);
  const secondaryPath = content.slug === "contact" ? "tel:+918880339999" : content.slug === "inspection-report" ? "/book-inspection" : isGuide ? "/services" : content.slug === "used-car-inspection" ? "/guides/used-car-inspection-checklist" : "/sample-report";
  const secondaryLabel = content.slug === "contact" ? "Call OMCAR" : content.slug === "inspection-report" ? "Book an Inspection" : isGuide ? "View Services" : content.slug === "used-car-inspection" ? "View Checklist" : "View Sample Report";
  const toc = [
    ...(isMasterclass ? [{ id: "masterclass-schedule-heading", label: "Six-day programme" }] : []),
    { id: "overview-heading", label: isGuide ? "Overview" : "Scope and approach" },
    { id: "inspection-checklist-heading", label: "Checklist" },
    { id: "inspection-reference-heading", label: "What to record" },
    { id: "common-questions-heading", label: "FAQs" },
    { id: "related-inspections-heading", label: "Related pages" }
  ];
  const nearby = isGuide
    ? guidePages.filter((page) => page.slug !== content.slug).slice(0, 3)
    : servicePages.filter((page) => page.slug !== content.slug).slice(0, 3);
const PAGE_HERO_IMAGES: Record<string, { image: string; label: string; alt: string }> = {
  "used-car-inspection": { image: "https://imgd-ct.aeplcdn.com/1056x660/n/cw/ec/40087/thar-exterior-right-front-three-quarter-37.jpeg?isig=0&q=80", label: "PRE-OWNED CAR INSPECTION", alt: "Mahindra Thar displayed for used-car inspection" },
  "new-car-pdi": { image: "https://htcms-prod-images.s3.ap-south-1.amazonaws.com/htmobile1/hyundai_new-verna/images/colours_hyundai-verna_titan-grey_1920x1033.jpg", label: "NEW CAR PDI", alt: "Hyundai Verna in a bright car showroom" },
  "used-car-pdi": { image: "https://imgd-ct.aeplcdn.com/1056x660/n/cw/ec/40087/thar-exterior-right-front-three-quarter-37.jpeg?isig=0&q=80", label: "PRE-OWNED CAR PDI", alt: "Mahindra Thar for pre-owned PDI" },
  "pre-purchase-inspection": { image: "https://imgd-ct.aeplcdn.com/1056x660/n/cw/ec/178525/glc-exterior-right-front-three-quarter-2.jpeg?isig=0&q=80", label: "PRE-PURCHASE INSPECTION", alt: "Mercedes-Benz GLC in a clean car bay" },
  "car-diagnostics": { image: "https://cdn-s3.autocarindia.com/Mahindra/xuv700/_KMC0974.JPG", label: "CAR DIAGNOSTICS", alt: "Mahindra XUV700 in an automotive inspection setting" },
  "inspection-report": { image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1400&q=90", label: "INSPECTION REPORTS", alt: "Car inspection report and documentation" },
  "car-condition-assessment": { image: "https://imgd-ct.aeplcdn.com/1056x660/n/cw/ec/178525/glc-exterior-right-front-three-quarter-2.jpeg?isig=0&q=80", label: "CAR CONDITION ASSESSMENT", alt: "Car condition assessment example car" },
  "fleet-car-inspection": { image: "https://cdn-s3.autocarindia.com/Mahindra/xuv700/_KMC0974.JPG", label: "FLEET CAR INSPECTION", alt: "Mahindra XUV700 representing fleet inspection" },
  "dealer-inspection-support": { image: "https://d2ol7oe51mr4n9.cloudfront.net/user_35mtirXTBJzeOp1GtU8b1ixSM0D/936fcbb7-1c2c-420f-ab93-c8a897dfb549.png", label: "DEALER INSPECTION SUPPORT", alt: "Toyota Fortuner in a professional inspection workshop" },
  "independent-car-inspection": { image: "https://htcms-prod-images.s3.ap-south-1.amazonaws.com/htmobile1/hyundai_new-verna/images/colours_hyundai-verna_titan-grey_1920x1033.jpg", label: "INDEPENDENT CAR INSPECTION", alt: "Hyundai Verna for independent car inspection" },
  "used-car-inspection-checklist": { image: "https://imgd-ct.aeplcdn.com/1056x660/n/cw/ec/40087/thar-exterior-right-front-three-quarter-37.jpeg?isig=0&q=80", label: "USED-CAR INSPECTION CHECKLIST", alt: "Mahindra Thar for used-car checklist" },
  "new-car-pdi-checklist": { image: "https://htcms-prod-images.s3.ap-south-1.amazonaws.com/htmobile1/hyundai_new-verna/images/colours_hyundai-verna_titan-grey_1920x1033.jpg", label: "NEW-CAR PDI CHECKLIST", alt: "Hyundai Verna for new-car delivery checks" },
  "tyre-and-wheel-checks": { image: "https://imgd-ct.aeplcdn.com/1056x660/n/cw/ec/178525/glc-exterior-right-front-three-quarter-2.jpeg?isig=0&q=80", label: "TYRE & WHEEL CHECKS", alt: "Mercedes-Benz GLC with visible wheels and tyres" },
  "paint-and-bodywork-checks": { image: "https://d2ol7oe51mr4n9.cloudfront.net/user_35mtirXTBJzeOp1GtU8b1ixSM0D/936fcbb7-1c2c-420f-ab93-c8a897dfb549.png", label: "PAINT & BODYWORK CHECKS", alt: "Toyota Fortuner reflecting body-panel condition" },
  "engine-bay-inspection-guide": { image: "https://d2ol7oe51mr4n9.cloudfront.net/user_35mtirXTBJzeOp1GtU8b1ixSM0D/18971d42-3c84-4532-b232-c7a29e9ac3dd.png", label: "ENGINE-BAY INSPECTION", alt: "Car under inspection in a workshop" },
  "underbody-inspection-checks": { image: "https://imgd-ct.aeplcdn.com/1056x660/n/cw/ec/40087/thar-exterior-right-front-three-quarter-37.jpeg?isig=0&q=80", label: "UNDERBODY INSPECTION", alt: "Mahindra Thar for underbody inspection context" },
  "road-test-observations": { image: "https://cdn-s3.autocarindia.com/Mahindra/xuv700/_KMC0974.JPG", label: "ROAD-TEST OBSERVATIONS", alt: "Mahindra XUV700 representing car assessment" },
  "documents-and-car-identity": { image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1400&q=90", label: "DOCUMENTS & CAR IDENTITY", alt: "Car inspection documentation and report" },
  "understanding-obd-codes": { image: "https://d2ol7oe51mr4n9.cloudfront.net/user_35mtirXTBJzeOp1GtU8b1ixSM0D/18971d42-3c84-4532-b232-c7a29e9ac3dd.png", label: "UNDERSTANDING OBD CODES", alt: "Automotive inspection in a workshop" },
  "what-goes-in-inspection-report": { image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1400&q=90", label: "WHAT GOES IN A REPORT", alt: "Car inspection report paperwork" },
  "how-long-does-inspection-take": { image: "https://htcms-prod-images.s3.ap-south-1.amazonaws.com/htmobile1/hyundai_new-verna/images/colours_hyundai-verna_titan-grey_1920x1033.jpg", label: "INSPECTION TIMING", alt: "Hyundai Verna being prepared for inspection" },
  "inspection-vs-regular-service": { image: "https://imgd-ct.aeplcdn.com/1056x660/n/cw/ec/178525/glc-exterior-right-front-three-quarter-2.jpeg?isig=0&q=80", label: "INSPECTION VS SERVICE", alt: "Mercedes-Benz GLC in a professional car bay" },
  "used-car-buying-checklist": { image: "https://imgd-ct.aeplcdn.com/1056x660/n/cw/ec/40087/thar-exterior-right-front-three-quarter-37.jpeg?isig=0&q=80", label: "USED-CAR BUYING CHECKLIST", alt: "Mahindra Thar before a used-car purchase" },
  "accident-damage-signs": { image: "https://d2ol7oe51mr4n9.cloudfront.net/user_35mtirXTBJzeOp1GtU8b1ixSM0D/936fcbb7-1c2c-420f-ab93-c8a897dfb549.png", label: "ACCIDENT-DAMAGE SIGNS", alt: "Toyota Fortuner shown for exterior condition review" },
  "water-damage-signs": { image: "https://imgd-ct.aeplcdn.com/1056x660/n/cw/ec/40087/thar-exterior-right-front-three-quarter-37.jpeg?isig=0&q=80", label: "WATER-DAMAGE SIGNS", alt: "Mahindra Thar for condition inspection guidance" },
  "how-to-review-car-photos": { image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1400&q=90", label: "REVIEWING CAR PHOTOS", alt: "Car inspection photography and reporting" },
  "car-inspection-scoring-explained": { image: "https://cdn-s3.autocarindia.com/Mahindra/xuv700/_KMC0974.JPG", label: "INSPECTION SCORING", alt: "Mahindra XUV700 for inspection scoring context" },
  "how-to-prepare-car-for-pdi": { image: "https://htcms-prod-images.s3.ap-south-1.amazonaws.com/htmobile1/hyundai_new-verna/images/colours_hyundai-verna_titan-grey_1920x1033.jpg", label: "PREPARE FOR PDI", alt: "Hyundai Verna in a bright inspection environment" },
  "inspection-for-first-time-buyers": { image: "https://d2ol7oe51mr4n9.cloudfront.net/user_35mtirXTBJzeOp1GtU8b1ixSM0D/936fcbb7-1c2c-420f-ab93-c8a897dfb549.png", label: "FIRST-TIME BUYER GUIDE", alt: "Toyota Fortuner before purchase inspection" },
  "car-inspector-career-guide": { image: "https://d2ol7oe51mr4n9.cloudfront.net/user_35mtirXTBJzeOp1GtU8b1ixSM0D/18971d42-3c84-4532-b232-c7a29e9ac3dd.png", label: "CAR INSPECTOR CAREER", alt: "Hands-on automotive inspection training" },
  "pre-delivery-inspection-basics": { image: "https://htcms-prod-images.s3.ap-south-1.amazonaws.com/htmobile1/hyundai_new-verna/images/colours_hyundai-verna_titan-grey_1920x1033.jpg", label: "PRE-DELIVERY INSPECTION BASICS", alt: "Hyundai Verna for pre-delivery inspection basics" },
  "visual-inspection-limits": { image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1400&q=90", label: "VISUAL INSPECTION LIMITS", alt: "Car inspection report and documentation" },
  "car-inspection-photo-checklist": { image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1400&q=90", label: "PHOTO EVIDENCE CHECKLIST", alt: "Car inspection photo and report documentation" },
  "service-history-review": { image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1400&q=90", label: "SERVICE HISTORY REVIEW", alt: "Automotive records and report review" },
  "brakes-and-suspension-observations": { image: "https://imgd-ct.aeplcdn.com/1056x660/n/cw/ec/178525/glc-exterior-right-front-three-quarter-2.jpeg?isig=0&q=80", label: "BRAKES & SUSPENSION", alt: "Mercedes-Benz GLC for car-system inspection" },
  "interior-and-electrical-checks": { image: "https://d2ol7oe51mr4n9.cloudfront.net/user_35mtirXTBJzeOp1GtU8b1ixSM0D/18971d42-3c84-4532-b232-c7a29e9ac3dd.png", label: "INTERIOR & ELECTRICAL CHECKS", alt: "Automotive inspection in a professional workshop" },
  "inspection-priority-levels": { image: "https://cdn-s3.autocarindia.com/Mahindra/xuv700/_KMC0974.JPG", label: "INSPECTION PRIORITY LEVELS", alt: "Mahindra XUV700 for inspection evaluation" },
  "preparing-for-independent-inspection": { image: "https://d2ol7oe51mr4n9.cloudfront.net/user_35mtirXTBJzeOp1GtU8b1ixSM0D/936fcbb7-1c2c-420f-ab93-c8a897dfb549.png", label: "PREPARE FOR INDEPENDENT INSPECTION", alt: "Toyota Fortuner before inspection" },
  "car-inspection-for-fleet-managers": { image: "https://cdn-s3.autocarindia.com/Mahindra/xuv700/_KMC0974.JPG", label: "FLEET INSPECTION FOR MANAGERS", alt: "Mahindra XUV700 for fleet inspection" },
  "masterclass": { image: "https://d2ol7oe51mr4n9.cloudfront.net/user_35mtirXTBJzeOp1GtU8b1ixSM0D/2f1faea6-1140-4625-9abe-5ef915fdea93.png", label: "PDI COACHING & TRAINING", alt: "Hands-on car PDI masterclass training" },
  "car-maintenance-checklist": { image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=2000&q=90", label: "MAINTENANCE ROUTINE", alt: "Car maintenance and inspection in a workshop" },
  "what-to-check-before-buying-used-car": { image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=2000&q=90", label: "BEFORE YOU BUY", alt: "Car exterior photographed for a pre-purchase decision" },
  "overlooked-car-maintenance-checks": { image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=2000&q=90", label: "THE DETAILS MATTER", alt: "Car ready for careful maintenance checks" },
  "about": { image: "https://d2ol7oe51mr4n9.cloudfront.net/user_35mtirXTBJzeOp1GtU8b1ixSM0D/18971d42-3c84-4532-b232-c7a29e9ac3dd.png", label: "ABOUT OMKAR INSPECTION", alt: "Professional automotive inspection workshop" },
  "contact": { image: "https://d2ol7oe51mr4n9.cloudfront.net/user_35mtirXTBJzeOp1GtU8b1ixSM0D/936fcbb7-1c2c-420f-ab93-c8a897dfb549.png", label: "CONTACT OMKAR INSPECTION", alt: "Toyota Fortuner in an inspection workshop" },
  "faq": { image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1400&q=90", label: "CAR INSPECTION FAQ", alt: "Car inspection reporting and documentation" },
};

const DEFAULT_PAGE_HERO = {
  image: "https://d2ol7oe51mr4n9.cloudfront.net/user_35mtirXTBJzeOp1GtU8b1ixSM0D/936fcbb7-1c2c-420f-ab93-c8a897dfb549.png",
  label: "CAR INSPECTION",
  alt: "Toyota Fortuner in a professional inspection workshop"
};
  const pageHero = PAGE_HERO_IMAGES[content.slug] || DEFAULT_PAGE_HERO;
  const heroImage = pageHero.image;
  
  const breadcrumbs = [
    { label: "Home", href: "/" },
    ...(isStatic ? [] : [{ label: isGuide ? "Guides" : "Services", href: isGuide ? "/guides" : "/services" }]),
    { label: content.title, href: isGuide ? "/guides/" + content.slug : (content.slug === "masterclass" ? "/masterclass" : (content.kind === "static" ? "/" + content.slug : "/services/" + content.slug)) }
  ];
  const canonicalPath = isGuide ? "/guides/" + content.slug : (content.slug === "masterclass" ? "/masterclass" : (content.kind === "static" ? "/" + content.slug : "/services/" + content.slug));
  const structuredData = {
    "@context": "https://schema.org",
    "@type": isGuide ? "Article" : (content.kind === "static" ? "WebPage" : "Service"),
    name: content.title,
    headline: content.title,
    description: content.metaDescription,
    url: "https://om-car-inspection-software.vercel.app" + canonicalPath,
    publisher: { "@type": "Organization", name: "OM Car Inspection", url: "https://om-car-inspection-software.vercel.app" },
    mainEntityOfPage: { "@type": "WebPage", "@id": "https://om-car-inspection-software.vercel.app" + canonicalPath }
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: breadcrumbs.filter((crumb, index, list) => index === list.length - 1 || crumb.href !== list[index + 1]?.href).map((crumb, index) => ({ "@type": "ListItem", position: index + 1, name: crumb.label, item: "https://om-car-inspection-software.vercel.app" + crumb.href }))
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: content.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer }
    }))
  };

  return (
    <div className="marketing-site page-fade-in om-detail-page">
      <SiteEffects />
      <ScrollMotion />
      <SiteNavigation />
      <main>
        {isMasterclass ? (
          <><div className="om-mobile-masterclass-image"><img src={heroImage} alt={pageHero.alt} fetchPriority="high" /></div><PdiTrainingHeroAnimation /></>
        ) : (
          <section className="marketing-hero">
            <div className="marketing-hero-content">
              <nav className="breadcrumbs" aria-label="Breadcrumb">
                {breadcrumbs.map((crumb, index) => <span key={crumb.label} className="breadcrumb-item">{index > 0 && <span aria-hidden="true" className="om-breadcrumb-divider">/</span>}{index === breadcrumbs.length - 1 ? <span aria-current="page">{crumb.label}</span> : <Link href={crumb.href as any}>{crumb.label}</Link>}</span>)}
              </nav>
              <div className="marketing-hero-grid">
                <div>
                  
                  <h1 className="marketing-hero-title">{content.title}</h1>
                  
                  <p className="marketing-hero-intro">{content.intro}</p>
                  <div className="marketing-hero-actions">
                    <Link href={primaryPath as any} className="site-button-v2 button-bright">{primaryLabel}</Link>
                    <Link href={secondaryPath as any} className="site-button-v2 button-glass om-ux-secondary">{secondaryLabel}</Link>
                  </div>
                </div>
              </div>
            </div>
            {isMasterclass ? (
              <PdiTrainingHeroAnimation />
            ) : (
              <div className="marketing-page-hero-photo" data-gsap-page-expand>
                <img src={heroImage} alt={pageHero.alt} fetchPriority="high" />
              </div>
            )}
          </section>
        )}

        <nav className="om-content-toc site-container-v2" aria-label="Table of contents">
          <h2>On this page</h2>
          <div>{toc.map((item) => <a key={item.id} href={"#" + item.id}>{item.label}</a>)}</div>
        </nav>

        {isMasterclass && <section className="marketing-main-section" aria-labelledby="masterclass-schedule-heading">
          <div className="site-container-v2">
            <div className="marketing-section-heading" data-gsap-reveal><h2 id="masterclass-schedule-heading">The six-day learning path</h2><p>Confirm actual batch dates, fees, venue, equipment and delivery details before enrolling.</p></div>
            <div className="masterclass-schedule-grid">
              {trainingDays.map((day, index) => <article key={day[0]} className="masterclass-schedule-card site-spotlight" data-reveal data-reveal-delay={index * 55}><span>{day[0]}</span><div><h3>{day[1]}</h3><p>{day[2]}</p></div></article>)}
            </div>
          </div>
        </section>}
        {isMasterclass && <TrainingCurriculum />}

        <section className="marketing-main-section" aria-labelledby="overview-heading">
          <div className="site-container-v2 marketing-two-col">
            <article className="marketing-copy" data-gsap-reveal>
              
              <h2 id="overview-heading">{isGuide ? "What to look for and what it means" : "What this inspection covers"}</h2>
              {isMasterclass && <p>{content.intro}</p>}
              <p>{content.overview}</p>
              {paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
              <p className="om-inline-links">Related: <Link href="/services/new-car-pdi">New car PDI</Link> · <Link href="/services/used-car-inspection">Used car inspection</Link> · <Link href="/sample-report">Report format</Link></p>
              <Link href={primaryPath as any} className="text-link-v2">{primaryLabel}</Link>
            </article>
            <aside className="marketing-check-panel site-spotlight" data-gsap-reveal>
              <h3 id="inspection-checklist-heading">{isGuide ? "Checklist to keep in mind" : "What a structured review may cover"}</h3>
              <ul className="marketing-check-list">
                {content.checks.map((check) => <li key={check}><span aria-hidden="true">•</span><div>{check}</div></li>)}
              </ul>
            </aside>
          </div>
        </section>

        <section className="marketing-main-section om-reference-section" aria-labelledby="inspection-reference-heading">
          <div className="site-container-v2">
            <h2 id="inspection-reference-heading">{isMasterclass ? "Training and enrolment reference" : "Inspection reference"}</h2>
            <div className="om-table-wrap">
              <table className="om-information-table">
                <thead><tr><th scope="col">Item</th><th scope="col">What it means for you</th></tr></thead>
                <tbody>
                  <tr><th scope="row">{isMasterclass ? "Learning focus" : "Purpose"}</th><td>{content.tagline}</td></tr>
                  <tr><th scope="row">{isGuide ? "Key evidence" : "Evidence and records"}</th><td>{extra?.evidence || content.checks.slice(0, 2).join("; ")}</td></tr>
                  <tr><th scope="row">Follow-up</th><td>{extra?.followup || content.faqs[0]?.answer || "Confirm unresolved concerns with the appropriate specialist."}</td></tr>
                  <tr><th scope="row">Next step</th><td><Link href={primaryPath as any}>{primaryLabel}</Link></td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="marketing-faq-section" aria-labelledby="common-questions-heading">
          <div className="site-container-v2 marketing-faq-shell">
            <div data-reveal><h2 id="common-questions-heading">Frequently asked questions</h2><p>Scope, limitations and next steps should be plain before anyone relies on an inspection result.</p></div>
            <div className="faq-list-v2">
              {content.faqs.map((faq, index) => <details key={faq.question} className="faq-item-v2" data-reveal data-reveal-delay={index * 55}><summary><span>{faq.question}</span><i /></summary><div className="faq-answer-v2"><p>{faq.answer}</p></div></details>)}
            </div>
          </div>
        </section>

        {nearby.length > 0 && <section className="marketing-main-section marketing-related-section">
          <div className="site-container-v2">
            <div className="marketing-section-heading" data-reveal><h2 id="related-inspections-heading">{isGuide ? "Related learning guides" : "Other ways we can help"}</h2><p>{isGuide ? "Continue learning with closely related topics." : "Explore related inspection services and reporting options."}</p></div>
            <div className="related-card-grid">
              {nearby.map((page, index) => <Link key={page.slug} href={((isGuide ? "/guides/" : "/services/") + page.slug) as any} className="related-card" data-reveal data-reveal-delay={index * 55}><h3>{page.title}</h3><p>{page.tagline}</p></Link>)}
            </div>
          </div>
        </section>}

        <section className="marketing-page-bottom-cta">
          <div className="site-container-v2 marketing-page-bottom-cta-inner" data-reveal>
            <div><h2>{isGuide ? "Find the right car inspection" : isMasterclass ? "Book your PDI training" : "Book your car inspection"}</h2><p>{isGuide ? "Choose the service that fits your car and situation. Confirm the scope before you book." : isMasterclass ? "Send a request for the current batch details, then confirm all terms directly before enrolling." : "Share the car and your goal. The team can discuss availability, access and the agreed deliverables."}</p></div>
            <Link href={primaryPath as any} className="site-button-v2 button-bright">{primaryLabel}</Link>
          </div>
        </section>
      </main>
      {isMasterclass && <CoachingInquiryForm />}
      <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
    </div>
  );
}
