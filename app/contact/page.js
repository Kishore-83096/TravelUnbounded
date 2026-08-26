import { Suspense } from "react";
import BookingForm from "@/components/BookingForm";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "Plan Your Trip | Travel Unbounded",
  description: "Tell Travel Unbounded about your next journey and receive thoughtful travel ideas.",
};

export default function ContactPage() {
  return <><Navbar /><main><section className="page-intro compact-intro"><div className="section-shell narrow-shell"><p className="eyebrow">Let&apos;s map it out</p><h1>A good trip begins with a good conversation.</h1><p className="lede">Tell us what you are dreaming about. We&apos;ll come back with thoughtful ideas and a route built around you.</p></div></section><section className="section-shell contact-layout" id="enquiry"><div className="contact-aside"><p className="eyebrow">Start your enquiry</p><h2>Where will you go next?</h2><p>Complete the form and our team will be in touch with the next steps.</p><div className="contact-note"><span aria-hidden="true">01</span><p>We reply with tailored ideas, not a generic brochure.</p></div><div className="contact-note"><span aria-hidden="true">02</span><p>Your details are used only to plan your enquiry.</p></div></div><Suspense fallback={<div className="booking-form">Loading enquiry form...</div>}><BookingForm /></Suspense></section></main><Footer /></>;
}
