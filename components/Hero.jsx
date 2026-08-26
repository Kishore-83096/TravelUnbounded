'use client';

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import destinations from "@/data/destinations";

const heroDestinations = destinations.slice(0, 5);

export default function Hero() {
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const rotation = window.setInterval(() => {
      setActiveImage((current) => (current + 1) % heroDestinations.length);
    }, 6000);

    return () => window.clearInterval(rotation);
  }, []);

  return (
    <section className="hero-section" aria-labelledby="hero-title">
      <div className="hero-backgrounds" aria-hidden="true">
        {heroDestinations.map((destination, index) => (
          <Image
            className={`hero-background-image${index === activeImage ? " is-active" : ""}`}
            key={destination.id}
            src={destination.image}
            alt=""
            fill
            priority={index === 0}
            sizes="100vw"
          />
        ))}
      </div>
      <div className="hero-texture" aria-hidden="true" />
      <div className="section-shell hero-content">
        <div className="hero-kicker"><span>01</span><p className="eyebrow">Travel, with more feeling</p></div>
        <div className="hero-copy-block"><h1 id="hero-title">Go somewhere<br /><i>that changes you.</i></h1><p className="hero-copy">Thoughtful journeys, vivid places, and the freedom to take the long way around.</p><Link className="button button-primary" href="/contact#enquiry">Plan your trip <span aria-hidden="true">-&gt;</span></Link></div>
        <div className="hero-aside"><p>Take the scenic route.</p><span>Handpicked journeys<br />across the world</span></div>
        <p className="hero-footnote"><span aria-hidden="true">*</span> Curated around your way of seeing the world</p>
      </div>
      <div className="hero-current-location" aria-live="polite">Now viewing <strong>{heroDestinations[activeImage].name}</strong></div>
      <div className="hero-stamp" aria-hidden="true">Est.<br /><strong>2024</strong></div>
    </section>
  );
}
