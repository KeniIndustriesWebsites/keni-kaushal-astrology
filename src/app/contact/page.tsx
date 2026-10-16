import { ArrowRight, Clock3, Mail, MapPin, Phone } from "lucide-react";
import { DirectContact, Footer, PageIntro } from "@/components/site";
import { business } from "@/lib/business";
import { Header } from "@/components/header";

export default function ContactPage() {
  return (
    <>
      <Header />
      <main>
        <PageIntro eyebrow="Contact" title="Bring your question.">There is no form to fill out. Reach out directly and tell us a little about what you would like guidance with.</PageIntro>
        <section className="section">
          <div className="container contact-grid">
            <div className="contact-panel">
              <span className="pill"><i /> Direct contact</span>
              <h2>Let&apos;s find a time to <em>talk.</em></h2>
              <div className="contact-list">
                <a href={`tel:${business.phone.replaceAll(" ", "")}`}><span><Phone size={18} /></span><div><small>Call or WhatsApp</small><strong>{business.phone}</strong><strong>{business.alternatePhone}</strong></div></a>
                <a href={`mailto:${business.email}`}><span><Mail size={18} /></span><div><small>Email</small><strong>{business.email}</strong></div></a>
                <div><span><MapPin size={18} /></span><div><small>Location</small><strong>{business.address}</strong></div></div>
                <div><span><Clock3 size={18} /></span><div><small>Availability</small><strong>By appointment</strong><p>Remote consultations available across India and worldwide.</p></div></div>
              </div>
            </div>
            <div className="contact-side">
              <span className="mini-orbit">ॐ</span>
              <span className="pill pill-light"><i /> What to include</span>
              <h3>A few useful details help us prepare.</h3>
              <ul><li>Your name and preferred language</li><li>The kind of reading you are looking for</li><li>Your preferred day and time</li><li>Birth details, if relevant to your question</li></ul>
              <a className="button button-light" href={`mailto:${business.email}?subject=Consultation%20enquiry`}>Email your enquiry <ArrowRight size={16} /></a>
            </div>
          </div>
        </section>
        <DirectContact />
      </main>
      <Footer />
    </>
  );
}
