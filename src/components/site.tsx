import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Mail, MapPin, Phone, Sparkles } from "lucide-react";
import { business } from "@/lib/business";
import { services } from "@/lib/services";

const tel = `tel:${business.phone.replaceAll(" ", "")}`;
const whatsapp = `https://wa.me/${business.phone.replace(/\D/g, "")}`;

export function Logo({ compact = false }: { compact?: boolean }) { return <Link href="/" className="brand" aria-label="Kaushal Astrology home"><Image className="brand-logo" src="/logo.png" width={58} height={58} alt="" priority />{!compact && <span className="brand-name">Kaushal <em>Astrology</em></span>}</Link>; }

export function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="container footer-grid">
          <div><Logo /><p className="footer-copy">Clarity for the path ahead, rooted in tradition and made practical for everyday life.</p></div>
          <div><h3 className="footer-label">Quick Links</h3><div className="footer-links"><Link href="/">Home</Link><Link href="/about">About</Link><Link href="/services">Services</Link><Link href="/contact">Contact</Link></div></div>
          <div><h3 className="footer-label">Services</h3><div className="footer-links">{services.slice(0, 6).map(([number, title]) => <Link key={number} href="/services">{title}</Link>)}</div></div>
          <div><h3 className="footer-label">Contact Info</h3><div className="footer-contact"><a href={tel}><Phone size={15} /> {business.phone}</a><a href={`tel:${business.alternatePhone.replaceAll(" ", "")}`}><Phone size={15} /> {business.alternatePhone}</a><a href={`mailto:${business.email}`}><Mail size={15} /> {business.email}</a><span><MapPin size={15} /> {business.address}</span></div></div>
        </div>
        <div className="container footer-bottom"><span>MSME: UDYAM-PB-18-0019522</span><span>© 2026 Kaushal Astrology. All rights reserved.</span></div>
      </footer>
      <a className="whatsapp" href={whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"><svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-1.6-.8-2.7-1.4-3.7-3.2-.3-.5.3-.5.8-1.5.1-.2 0-.4 0-.5-.1-.1-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5 1.9.8 2.6.9 3.5.7.6-.1 1.7-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.4zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-2.9-.4-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z" /></svg></a>
    </>
  );
}

export function CompassArt() {
  const ticks = Array.from({ length: 36 }, (_, i) => i * 10);
  return (
    <svg className="compass-art" viewBox="0 0 400 400" role="img" aria-label="Illustration of a vastu compass">
      <circle cx="200" cy="200" r="190" className="ca-fill" />
      <circle cx="200" cy="200" r="190" className="ca-line" />
      <circle cx="200" cy="200" r="150" className="ca-line ca-dash" />
      <circle cx="200" cy="200" r="110" className="ca-line" />
      {ticks.map((deg) => <line key={deg} x1="200" y1="14" x2="200" y2={deg % 90 === 0 ? 34 : 24} className="ca-tick" transform={`rotate(${deg} 200 200)`} />)}
      <path className="ca-star" d="M200 62 L222 178 L338 200 L222 222 L200 338 L178 222 L62 200 L178 178 Z" />
      <path className="ca-star ca-star-2" d="M200 100 L212 188 L300 200 L212 212 L200 300 L188 212 L100 200 L188 188 Z" transform="rotate(45 200 200)" />
      <circle cx="200" cy="200" r="16" className="ca-core" />
      <text x="200" y="58" className="ca-dir">N</text><text x="352" y="207" className="ca-dir">E</text><text x="200" y="356" className="ca-dir">S</text><text x="48" y="207" className="ca-dir">W</text>
    </svg>
  );
}

export function PageIntro({ eyebrow, title, children }: { eyebrow: string; title: string; children: React.ReactNode }) { return <section className="page-intro"><div className="container page-intro-inner"><span className="pill pill-light"><i /> {eyebrow}</span><h1>{title}</h1><p className="intro-copy">{children}</p><nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span>{eyebrow}</span></nav></div></section>; }

export function SectionHeading({ pill, title, accent, children, light = false }: { pill: string; title: string; accent?: string; children?: React.ReactNode; light?: boolean }) { return <div className={`section-heading ${light ? "section-heading-light" : ""}`}><span className={`pill ${light ? "pill-light" : ""}`}><i /> {pill}</span><h2>{title} {accent && <em>{accent}</em>}</h2>{children && <p>{children}</p>}</div>; }

export function DirectContact() { return <section className="direct-contact"><div className="container direct-inner"><div><span className="pill pill-light"><i /> A clearer next step</span><h2>Let&apos;s read the patterns <em>together.</em></h2></div><div className="direct-actions"><a href={tel} className="button button-light"><Phone size={16} /> Call {business.phone}</a><a href={`mailto:${business.email}`} className="text-link light-link">Send an email <ArrowRight size={16} /></a></div></div></section>; }

export function ServiceCard({ number, title, description, icon: Icon = Sparkles }: { number: string; title: string; description: string; icon?: typeof Sparkles }) { return <article className="service-card"><div className="service-card-top"><span className="service-icon"><Icon size={22} strokeWidth={1.7} /></span><span className="service-number">{number}</span></div><h3>{title}</h3><p>{description}</p><Link href="/contact" className="card-link">Enquire about this <ArrowRight size={15} /></Link></article>; }
