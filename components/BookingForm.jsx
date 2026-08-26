'use client';

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import destinationsData from "@/data/destinations";
import LoadingSpinner from "./LoadingSpinner";

const initialForm = { name: "", email: "", phone: "", countryCode: "+91", destination: "", destinationCategory: "", travelDate: "", numberOfPeople: "1", hotelCategory: "", numberOfChildren: "0", message: "" };
const categories = ["India", "International"];
const hotelCategories = ["Standard", "Deluxe", "Luxury"];
const countryCodes = ["+91", "+1", "+44", "+61", "+971"];

function getToday() {
  const today = new Date();
  return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
}

export default function BookingForm() {
  const searchParams = useSearchParams();
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const today = getToday();
  const selectedDestination = destinationsData.find((destination) => destination.name === form.destination);
  const availableDestinations = destinationsData.filter((destination) => !form.destinationCategory || destination.category === form.destinationCategory);
  const hasPrefilledDestination = Boolean(searchParams.get("destination"));

  useEffect(() => {
    const destinationName = searchParams.get("destination");
    const destination = destinationsData.find((item) => item.name === destinationName);
    if (destination) {
      setForm((current) => ({ ...current, destination: destination.name, destinationCategory: destination.category }));
    }
  }, [searchParams]);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => {
      if (name === "destinationCategory") return { ...current, destinationCategory: value, destination: "" };
      if (name === "destination") {
        const destination = destinationsData.find((item) => item.name === value);
        return { ...current, destination: value, destinationCategory: destination?.category || current.destinationCategory };
      }
      if (name === "phone") return { ...current, phone: value.replace(/\D/g, "").slice(0, 10) };
      return { ...current, [name]: value };
    });
    if (status.type) setStatus({ type: "", message: "" });
  }

  function validate() {
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim() || !form.destination || !form.destinationCategory || !form.travelDate || !form.numberOfPeople || !form.hotelCategory) return "Please complete all required fields.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) return "Please enter a valid email address.";
    if (!/^\d{10}$/.test(form.phone)) return "Please enter exactly 10 digits for your phone number.";
    if (!/^\d+$/.test(form.numberOfPeople) || Number(form.numberOfPeople) < 1) return "Number of people must be at least 1.";
    if (!hotelCategories.includes(form.hotelCategory)) return "Please select a valid hotel category.";
    if (!/^\d+$/.test(form.numberOfChildren) || Number(form.numberOfChildren) < 0) return "Number of children cannot be negative.";
    if (!selectedDestination || selectedDestination.category !== form.destinationCategory) return "Please select a destination from the chosen category.";
    if (form.travelDate < today) return "Travel date cannot be in the past.";
    return "";
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const validationMessage = validate();
    if (validationMessage) { setStatus({ type: "error", message: validationMessage }); return; }
    setIsSubmitting(true);
    setStatus({ type: "", message: "" });
    try {
      const payload = { ...form, phone: `${form.countryCode}${form.phone}` };
      delete payload.countryCode;
      const response = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.message || "Unable to submit enquiry.");
      setForm(initialForm);
      setStatus({ type: "success", message: "Thank you. Your enquiry is on its way to our team." });
    } catch (error) {
      setStatus({ type: "error", message: error.message || "Something went wrong. Please try again." });
    } finally { setIsSubmitting(false); }
  }

  return <form className="booking-form" onSubmit={handleSubmit} noValidate><div className="form-grid"><div className="field"><label htmlFor="name">Name *</label><input id="name" name="name" value={form.name} onChange={updateField} autoComplete="name" /></div><div className="field"><label htmlFor="email">Email *</label><input id="email" name="email" type="email" value={form.email} onChange={updateField} autoComplete="email" /></div><div className="field phone-field"><label htmlFor="phone">Phone number *</label><div className="phone-input"><select id="countryCode" name="countryCode" aria-label="Country code" value={form.countryCode} onChange={updateField}>{countryCodes.map((code) => <option key={code} value={code}>{code}</option>)}</select><input id="phone" name="phone" type="tel" inputMode="numeric" pattern="[0-9]{10}" maxLength={10} value={form.phone} onChange={updateField} autoComplete="tel-national" placeholder="10-digit number" /></div></div><div className="field"><label htmlFor="destinationCategory">Travel region *</label><select id="destinationCategory" name="destinationCategory" value={form.destinationCategory} onChange={updateField} disabled={hasPrefilledDestination}><option value="">Choose a region</option>{categories.map((category) => <option key={category} value={category}>{category}</option>)}</select></div><div className="field"><label htmlFor="destination">Destination *</label><select id="destination" name="destination" value={form.destination} onChange={updateField}><option value="">Select a destination</option>{availableDestinations.map((destination) => <option key={destination.id} value={destination.name}>{destination.name}</option>)}</select></div><div className="field"><label htmlFor="travelDate">Travel date *</label><input id="travelDate" name="travelDate" type="date" min={today} value={form.travelDate} onChange={updateField} /></div><div className="field"><label htmlFor="numberOfPeople">Number of people *</label><input id="numberOfPeople" name="numberOfPeople" type="number" min="1" step="1" value={form.numberOfPeople} onChange={updateField} /></div><div className="field"><label htmlFor="hotelCategory">Hotel category *</label><select id="hotelCategory" name="hotelCategory" value={form.hotelCategory} onChange={updateField}><option value="">Choose a category</option>{hotelCategories.map((category) => <option key={category} value={category}>{category}</option>)}</select></div><div className="field"><label htmlFor="numberOfChildren">Number of children</label><input id="numberOfChildren" name="numberOfChildren" type="number" min="0" step="1" value={form.numberOfChildren} onChange={updateField} /></div><div className="field field-full"><label htmlFor="message">Your travel notes</label><textarea id="message" name="message" value={form.message} onChange={updateField} placeholder="Tell us what you are imagining..." maxLength={2000} /></div></div>{status.message && <p className={status.type === "success" ? "form-success" : "form-error"} role="alert">{status.message}</p>}<div className="form-actions"><small>* Required fields</small><button className="button button-primary" type="submit" disabled={isSubmitting}>{isSubmitting ? <><LoadingSpinner /> Sending...</> : <>Send enquiry <span aria-hidden="true">-&gt;</span></>}</button></div></form>;
}
