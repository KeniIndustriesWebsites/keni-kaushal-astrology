import Link from "next/link";
import { ArrowRight, Check, Compass, Home as HomeIcon, Sparkles } from "lucide-react";
import { DirectContact, Footer, SectionHeading, ServiceCard } from "@/components/site";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { featured, services } from "@/lib/services";

const steps = [
  ["01", "Share your context", "Tell us what is on your mind and what kind of guidance you are looking for."],
  ["02", "Receive a personal reading", "Your chart and questions are considered together, with time for conversation."],
  ["03", "Move forward clearly", "Take away practical next steps you can return to when decisions feel uncertain."],
];
const stats = [["12+", "Years of practice"], ["15", "Ways we can guide you"], ["1:1", "Personal attention"]];
const gradients = ["grad-red", "grad-blue", "grad-green", "grad-purple", "grad-amber", "grad-teal"];

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />

        <section className="section">
          <div className="container">
            <SectionHeading pill="What we help with" title="Guidance for the" accent="moments that matter">From a new business decision to a home that never feels settled, every reading leaves you with grounded, actionable perspective.</SectionHeading>
            <div className="service-grid">
              <ServiceCard number="01" title="Kundli & Birth Chart" description="Understand your innate strengths, timing and the themes shaping your next chapter." icon={Sparkles} />
              <ServiceCard number="02" title="Vastu Consultation" description="Bring balance to your home, office or new space through practical vastu principles." icon={HomeIcon} />
              <ServiceCard number="03" title="Career & Business" description="Choose direction with a clearer view of opportunities, transitions and timing." icon={Compass} />
            </div>
            <div className="center"><Link href="/services" className="button button-solid">View all services <ArrowRight size={16} /></Link></div>
          </div>
        </section>

        <section className="harmonize">
          <div className="container">
            <SectionHeading light pill="Vastu & astro consulting" title="Harmonize Your" accent="Environment" />
            <div className="feature-stack">
              {featured.map((item) => (
                <article className={`feature feature-${item.theme}`} key={item.number}>
                  <div className="feature-side"><span className="feature-tag">{item.tag}</span><span className="feature-number">{item.number}</span><span className="feature-orb"><item.icon size={44} strokeWidth={1.3} /></span></div>
                  <div className="feature-body">
                    <span className="pill pill-theme"><i /> {item.badge}</span>
                    <h3>{item.title} <span>— {item.accent}</span></h3>
                    <dl className="feature-details">{item.details.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
                    <Link href="/contact" className="feature-cta">{item.cta} <ArrowRight size={14} /></Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-cream">
          <div className="container split">
            <div>
              <SectionHeading pill="Our services" title="Explore all our" accent="consultations">Astrology can help you see the shape of a season. Vastu can help you shape the spaces where that season unfolds.</SectionHeading>
              <ul className="check-list"><li><Check size={16} /> Clear, personalised interpretation</li><li><Check size={16} /> Respectful and confidential conversations</li><li><Check size={16} /> Remote consultations across India and worldwide</li></ul>
              <Link href="/services" className="button button-solid">Browse all services <ArrowRight size={16} /></Link>
            </div>
            <div className="grad-list">
              {services.slice(0, 6).map(([number, title], i) => <Link href="/services" key={number} className={`grad-row ${gradients[i]}`}><span>{title}</span><ArrowRight size={18} /></Link>)}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container process-grid">
            <SectionHeading pill="A thoughtful process" title="Come with a question." accent="Leave with direction." />
            <div className="process-list">
              {steps.map(([number, title, text]) => <div key={number}><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div></div>)}
            </div>
          </div>
        </section>

        <section className="trust">
          <div className="container">
            <h2>Trusted guidance, <em>one conversation at a time</em></h2>
            <div className="stats">{stats.map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>
          </div>
        </section>

        <DirectContact />
      </main>
      <Footer />
    </>
  );
}
