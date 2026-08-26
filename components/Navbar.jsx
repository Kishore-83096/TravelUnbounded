'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useEffect } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    if (pathname !== "/") {
      setIsScrolled(true);
      return undefined;
    }

    const updateHeader = () => setIsScrolled(window.scrollY > 70);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, [pathname]);

  return (
    <header className={`site-header${pathname === "/" && !isScrolled ? " is-transparent" : " is-scrolled"}`}>
      <nav className="nav-shell" aria-label="Main navigation">
        <Link className="brand" href="/" onClick={closeMenu}><span className="brand-mark" aria-hidden="true">TU</span><span>Travel <em>Unbounded</em></span></Link>
        <button className="menu-toggle" type="button" aria-expanded={isOpen} aria-controls="site-menu" onClick={() => setIsOpen(!isOpen)}><span className="sr-only">{isOpen ? "Close" : "Open"} navigation menu</span><span aria-hidden="true">{isOpen ? "x" : "menu"}</span></button>
        <div className={`site-menu${isOpen ? " is-open" : ""}`} id="site-menu">
          <Link href="/" onClick={closeMenu}>Home</Link><Link href="/destinations" onClick={closeMenu}>Destinations</Link><Link href="/about" onClick={closeMenu}>About</Link><Link href="/contact" onClick={closeMenu}>Contact</Link><Link className="nav-cta" href="/contact#enquiry" onClick={closeMenu}>Plan your trip <span aria-hidden="true">-&gt;</span></Link>
        </div>
      </nav>
    </header>
  );
}
