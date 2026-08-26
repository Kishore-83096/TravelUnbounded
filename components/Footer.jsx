import Link from "next/link";

export default function Footer() {
  return <footer className="site-footer"><div className="section-shell footer-grid"><div><Link className="brand footer-brand" href="/"><span className="brand-mark" aria-hidden="true">TU</span><span>Travel <em>Unbounded</em></span></Link><p>Go well. Go curious.</p></div><div className="footer-links"><Link href="/destinations">Destinations</Link><Link href="/about">About us</Link><Link href="/contact">Contact</Link><Link href="/contact#enquiry">Plan your trip</Link></div><div className="footer-contact"><span>Start a conversation</span><a href="mailto:hello@travelunbounded.com">hello@travelunbounded.com</a></div></div><div className="section-shell footer-bottom"><span>Travel Unbounded, wherever next.</span><span>Made for the curious.</span></div></footer>;
}
