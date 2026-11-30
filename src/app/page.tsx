import { BrandsSection } from "@/components/brands-section";
import { ContactSection } from "@/components/contact-section";
import { FaqSection } from "@/components/faq-section";
import { FloatingSocial } from "@/components/floating-social";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { PortfolioSection } from "@/components/portfolio-section";
import { MotionProvider } from "@/components/motion-provider";
import { ServiceProvider } from "@/components/service-context";
import { ServicesSection } from "@/components/services-section";
import { StepsSection } from "@/components/steps-section";
import { TopStrip } from "@/components/top-strip";
import { TrustBand } from "@/components/trust-band";
import { WhySection } from "@/components/why-section";

export default function Home() {
  return <MotionProvider><ServiceProvider><div className="site-shell">
    <TopStrip />
    <Header />
    <main>
      <Hero />
      <TrustBand />
      <ServicesSection />
      <BrandsSection />
      <PortfolioSection />
      <WhySection />
      <StepsSection />
      <FaqSection />
      <ContactSection />
    </main>
    <Footer />
    <FloatingSocial />
  </div></ServiceProvider></MotionProvider>;
}
