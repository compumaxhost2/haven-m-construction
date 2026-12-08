import Hero from './Hero';
import Marquee from './Marquee';
import IntroductionSection from './IntroductionSection';
import ServicesSection from './ServicesSection';
import WhyChooseSection from './WhyChooseSection';
import PortfolioSection from './PortfolioSection';
import ServiceAreaSection from './ServiceAreaSection';
import TestimonialsSection from './TestimonialsSection';
import FaqSection from './FaqSection';
import ContactSection from './ContactSection';

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Marquee />
      <IntroductionSection />
      <ServicesSection />
      <WhyChooseSection />
      <PortfolioSection />
      <ServiceAreaSection />
      <TestimonialsSection />
      <FaqSection />
      <ContactSection />
    </main>
  );
}
