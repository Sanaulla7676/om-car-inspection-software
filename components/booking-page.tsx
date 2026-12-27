"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Clock3, GraduationCap, ShieldCheck } from "lucide-react";
import { SiteNavigation } from "@/components/site-navigation";
import { SiteFooter } from "@/components/site-footer";
import { SiteEffects } from "@/components/site-effects";

type BookingPageProps = { type: "inspection" | "masterclass" };

export function BookingPage({ type }: BookingPageProps) {
  const isClass = type === "masterclass";
  const [inspectionType, setInspectionType] = useState("Used car inspection");
  useEffect(() => {
    const selected = new URLSearchParams(window.location.search).get("type");
    if (selected && ["Used car inspection", "New car PDI", "Used-car PDI", "Pre-purchase inspection", "Diagnostic assessment", "Fleet / dealer support", "Other / not sure"].includes(selected)) setInspectionType(selected);
  }, []);
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [bookingRef, setBookingRef] = useState("");
  const [whatsappUrl, setWhatsappUrl] = useState("");

  async function submitRequest(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || sent) return;
    setBusy(true);
    setError("");

    const form = new FormData(event.currentTarget);
    const value = (key: string) => String(form.get(key) ?? "").trim();
    const payload = {
      requestType: isClass ? "masterclass" : "inspection",
      fullName: value("Name"),
      mobile: value("Mobile"),
      email: value("Email"),
      preferredDate: value(isClass ? "Preferred batch date" : "Preferred date"),
      experienceLevel: value("Experience level"),
      learningGoals: value("Learning goals"),
      vehicleMakeModel: value("Vehicle make and model"),
      modelYear: value("Model year"),
      inspectionType: value("Inspection type"),
      vehicleLocation: value("Vehicle location"),
      notes: value("Notes"),
      website: value("Website"),
    };

    try {
      const response = await fetch("/api/public/booking-requests", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.ok || !result?.id) {
        throw new Error(result?.error || "We could not save your request. Please try again.");
      }

      const heading = isClass ? "6-Day Car Inspection Masterclass Request" : "Car Inspection Booking Request";
      const message = [
        heading,
        "Reference: " + result.id,
        "Name: " + payload.fullName,
        "Mobile: " + payload.mobile,
        payload.email ? "Email: " + payload.email : "",
        "Preferred date: " + payload.preferredDate,
        isClass
          ? "Experience level: " + payload.experienceLevel + "\nLearning goals: " + payload.learningGoals
          : "Car: " + payload.vehicleMakeModel + (payload.modelYear ? " (" + payload.modelYear + ")" : "") + "\nInspection type: " + payload.inspectionType + "\nLocation: " + payload.vehicleLocation + "\nNotes: " + payload.notes,
        "Please contact me to confirm availability and next steps.",
      ].filter(Boolean).join("\n\n");

      setBookingRef(result.id);
      setWhatsappUrl("https://wa.me/918880339999?text=" + encodeURIComponent(message));
      setSent(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : "We could not save your request. Please try again or contact the team directly.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="booking-page page-fade-in">
      <SiteEffects />
      <SiteNavigation />
      <main className="booking-shell-v2">
        <div className="om-utility-hero om-booking-hero"><img src={isClass ? "https://d2ol7oe51mr4n9.cloudfront.net/user_35mtirXTBJzeOp1GtU8b1ixSM0D/2f1faea6-1140-4625-9abe-5ef915fdea93.png" : "https://d2ol7oe51mr4n9.cloudfront.net/user_35mtirXTBJzeOp1GtU8b1ixSM0D/936fcbb7-1c2c-420f-ab93-c8a897dfb549.png"} alt={isClass ? "Car inspection practical training" : "Vehicle inspection appointment"} fetchPriority="high"/></div>
        <div className="booking-intro-v2">
          
          <h1>{isClass ? "Book PDI Training" : "Book a Car Inspection"}</h1>
          <p>{isClass ? "Request a place in the six-day hands-on masterclass. Share your preferred batch details and the team can discuss dates, venue and fees before confirmation." : "Tell us about the car and the inspection you need. The team can confirm availability, location, scope and pricing before your booking is final."}</p>
        </div>
        <form id="booking-form" className="booking-form-v2" onSubmit={submitRequest}>
          <div className="booking-form-heading-v2"><div><h2>{isClass ? "Masterclass slot request" : "Inspection request"}</h2></div></div>
          <div className="booking-fields-v2">
            <label>Full name<input required name="Name" autoComplete="name" maxLength={120} placeholder="Enter your name" /></label>
            <label>Mobile number<input required name="Mobile" inputMode="tel" autoComplete="tel" maxLength={30} placeholder="+91" /></label>
            <label className="span-two">Email address (optional)<input name="Email" type="email" autoComplete="email" maxLength={254} placeholder="you@example.com" /></label>
            {isClass ? <>
              <label className="span-two">Preferred batch date<input required name="Preferred batch date" type="date" /></label>
              <label className="span-two">Your experience level<select name="Experience level" defaultValue="" required><option value="" disabled>Select one</option><option>Beginner</option><option>Automotive student</option><option>Workshop / service experience</option><option>Existing inspector</option><option>Career change</option></select></label>
              <label className="span-two">What would you like to learn?<textarea name="Learning goals" rows={3} maxLength={1500} placeholder="For example: used-car checks, PDI, reporting…" /></label>
            </> : <>
              <label>Car make and model<input required name="Vehicle make and model" maxLength={120} placeholder="e.g. Hyundai Creta" /></label>
              <label>Model year<input name="Model year" inputMode="numeric" maxLength={4} placeholder="e.g. 2022" /></label>
              <label>Inspection type<select name="Inspection type" value={inspectionType} onChange={event => setInspectionType(event.target.value)}><option>Used car inspection</option><option>New car PDI</option><option>Used-car PDI</option><option>Pre-purchase inspection</option><option>Diagnostic assessment</option><option>Fleet / dealer support</option><option>Other / not sure</option></select></label>
              <label>Preferred date<input required name="Preferred date" type="date" /></label>
              <label className="span-two">Car location<input required name="Vehicle location" maxLength={200} placeholder="Area / city / workshop or dealership" /></label>
              <label className="span-two">Additional information<textarea name="Notes" rows={3} maxLength={2000} placeholder="Anything the inspector should know?" /></label>
            </>}
            <label aria-hidden="true" style={{position:"absolute",left:"-10000px",width:"1px",height:"1px",overflow:"hidden"}}>Leave this field empty<input name="Website" tabIndex={-1} autoComplete="off" /></label>
          </div>
          <button className="booking-submit-v2" type="submit" disabled={busy || sent}>{busy ? "Saving request…" : sent ? "Request saved" : isClass ? "Submit Training Enquiry" : "Submit Booking Request"} </button>
          <p className="booking-privacy-v2">Your request is saved for the team. It is not a confirmed appointment or course place until the team confirms it.</p>
          {error && <p className="booking-sent-v2" role="alert">{error}</p>}
          {sent && <div className="booking-sent-v2" role="status"><CheckCircle2 size={16}/><span>Request saved. Reference <strong>{bookingRef.slice(0,8).toUpperCase()}</strong>. Continue in WhatsApp to send the team your details and discuss confirmation. <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">Continue in WhatsApp </a></span></div>}
        </form>
        <div className="om-booking-information">          <section id="booking-prepare" className="om-reference-section"><h2>{isClass ? "Before requesting training" : "Before requesting an inspection"}</h2>
            <p>{isClass ? "Review the six-day learning outline and consider which practical skills you want to build. Share your current experience so the team can explain the relevant batch and confirm the actual learning arrangements." : "Share the exact vehicle make and model, the area or dealership and the reason for inspection. A new-car PDI and a pre-purchase used-car review address different situations. If you have noticed a particular concern, describe it without guessing at its cause."}</p>
            <p>{isClass ? "Confirm the actual dates, venue, fees, equipment, trainer details and practical requirements directly. The request is not an enrolled place, and attendance does not guarantee a job or earnings." : "Before considering an appointment confirmed, ask about access, scope, availability, price and report delivery. If a concern requires a specialist assessment or legal ownership check, arrange that separately."}</p>
            <p>{isClass ? "Choose your preferred batch date below and wait for confirmation from the team." : "Choose your inspection type and preferred date below. If you are unsure, review the service details and explain your question."} <Link href={isClass ? "/masterclass" : "/services"}>{isClass ? "Read the masterclass outline" : "Compare inspection services"}</Link>.</p>
            <div className="om-table-wrap"><table className="om-information-table"><thead><tr><th>Request detail</th><th>What to share</th></tr></thead><tbody><tr><th scope="row">{isClass ? "Experience" : "Vehicle"}</th><td>{isClass ? "Current skill level and learning goals" : "Make, model, year and reason for inspection"}</td></tr><tr><th scope="row">Timing</th><td>Preferred date for the team to review</td></tr><tr><th scope="row">Confirmation</th><td>Team confirms availability, terms and fees</td></tr></tbody></table></div>
          </section>
          <div className="booking-benefits-v2">
            <div className="booking-benefit-v2"><span className="booking-benefit-icon-v2"><CheckCircle2 size={17}/></span><div><b>{isClass ? "Practical learning outline" : "Structured inspection"}</b><small>{isClass ? "Guided exercises across six days" : "Visible checks and documented observations"}</small></div></div>
            <div className="booking-benefit-v2"><span className="booking-benefit-icon-v2"><Clock3 size={17}/></span><div><b>Request first, confirmation next</b><small>Your request is saved. The team must still confirm availability.</small></div></div>
            {isClass && <div className="booking-benefit-v2"><span className="booking-benefit-icon-v2"><GraduationCap size={17}/></span><div><b>Built around fundamentals</b><small>Safe observation, evidence capture and clear reporting.</small></div></div>}
          </div>
          {isClass && <div className="booking-disclaimer-v2"><ShieldCheck size={18}/><p>The course is a learning outline, not a guarantee of job placement, certification or income. Confirm the actual batch details and terms before paying.</p></div>}
</div>
      </main>
      <SiteFooter />
    </div>
  );
}
