"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { CompassArt } from "@/components/site";

const slides = [
  { eyebrow: "Vedic astrology", title: "Kundli & Birth Chart", lead: "Understand your strengths, timing and the themes shaping your next chapter.", cta: "Book a reading", note: "Timings, remedies & clarity" },
  { eyebrow: "Vastu shastra", title: "Vastu for Home", lead: "Bring balance, health and prosperity to the space you live in.", cta: "Make your home vastu perfect", note: "Directions, elements & remedies" },
  { eyebrow: "Numerology", title: "Name & Number Analysis", lead: "Align your name, phone number and signature with the life you are building.", cta: "Get your chart", note: "Loshu grid & Chaldean study" },
];

export function Hero() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setActive((i) => (i + 1) % slides.length), 6000);
    return () => clearInterval(id);
  }, []);
  return (
    <section className="hero" aria-roledescription="carousel" aria-label="Featured services">
      <div className="hero-track" style={{ transform: `translateX(-${active * 100}%)` }}>
        {slides.map((slide, i) => (
          <div className="hero-slide" key={slide.title} aria-hidden={i !== active} inert={i !== active}>
            <div className="container hero-grid">
              <div className="hero-copy">
                <span className="pill"><i /> {slide.eyebrow}</span>
                <h1>{slide.title}</h1>
                <span className="hero-rule" />
                <p className="hero-text">{slide.lead}</p>
                <div className="hero-actions">
                  <Link href="/contact" className="button button-grad">{slide.cta} <ArrowRight size={17} /></Link>
                  <Link href="/services" className="button button-ghost">Explore services</Link>
                </div>
              </div>
              <div className="hero-art"><CompassArt /><p className="hero-note">{slide.note}</p></div>
            </div>
          </div>
        ))}
      </div>
      <div className="hero-dots">
        {slides.map((slide, i) => <button key={slide.title} className={i === active ? "dot dot-active" : "dot"} onClick={() => setActive(i)} aria-label={`Show ${slide.title}`} aria-current={i === active} />)}
      </div>
    </section>
  );
}
