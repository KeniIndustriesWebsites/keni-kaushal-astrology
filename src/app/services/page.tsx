import { DirectContact, Footer, PageIntro, ServiceCard } from "@/components/site";
import { Header } from "@/components/header";
import { services } from "@/lib/services";

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main>
        <PageIntro eyebrow="Our services" title="Guidance for every chapter.">Astrology can help you see the shape of a season. Vastu can help you shape the spaces where that season unfolds. Choose the kind of support that feels right for you.</PageIntro>
        <section className="section">
          <div className="container">
            <div className="service-grid service-grid-large">{services.map(([number, title, description, icon]) => <ServiceCard key={number} number={number} title={title} description={description} icon={icon} />)}</div>
          </div>
        </section>
        <DirectContact />
      </main>
      <Footer />
    </>
  );
}
