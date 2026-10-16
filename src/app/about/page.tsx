import { ArrowRight, Check, Star } from "lucide-react";
import Link from "next/link";
import { CompassArt, DirectContact, Footer, PageIntro } from "@/components/site";
import { Header } from "@/components/header";

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        <PageIntro eyebrow="About us" title="Ancient language. Modern questions.">Based in Rupnagar, Punjab, Kaushal Astrology brings a personal and practical approach to Vedic astrology and vastu consultation.</PageIntro>
        <section className="section">
          <div className="container split">
            <div className="about-visual"><CompassArt /><div className="about-caption"><Star size={15} fill="currentColor" /> Insight should feel personal.</div></div>
            <div className="about-copy">
              <span className="pill"><i /> A grounded approach</span>
              <h2>There is room for both intuition and <em>practical action.</em></h2>
              <p>Astrology is not about handing your choices over to fate. It is a way to notice patterns, understand timing and meet your decisions with more awareness.</p>
              <p>Our readings make space for your lived experience. We listen carefully, interpret thoughtfully and focus on what you can do with the insight you receive.</p>
              <ul className="check-list"><li><Check size={16} /> Clear, personalised interpretation</li><li><Check size={16} /> Respectful and confidential conversations</li><li><Check size={16} /> Practical guidance you can return to</li></ul>
              <Link href="/contact" className="button button-solid">Talk with us <ArrowRight size={16} /></Link>
            </div>
          </div>
        </section>
        <section className="trust">
          <div className="container">
            <h2>Rooted in practice, <em>built on listening</em></h2>
            <div className="stats"><div><strong>12+</strong><span>Years of practice</span></div><div><strong>15</strong><span>Ways we can guide you</span></div><div><strong>1:1</strong><span>Personal attention</span></div></div>
          </div>
        </section>
        <DirectContact />
      </main>
      <Footer />
    </>
  );
}
