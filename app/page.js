import Link from "next/link";
import DestinationSection from "@/components/DestinationSection";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";

export default function HomePage() {
  return <><Navbar /><main><Hero /><DestinationSection featured /><section className="journey-band" aria-labelledby="journey-title"><div className="section-shell journey-content"><p className="eyebrow">Your next chapter starts here</p><h2 id="journey-title">Tell us where your curiosity leads.</h2><p>Share a few details and our travel team will shape the right route for you.</p><Link className="button button-light" href="/contact#enquiry">Start planning</Link></div></section></main><Footer /></>;
}
