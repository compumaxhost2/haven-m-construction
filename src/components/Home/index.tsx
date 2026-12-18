import dynamic from 'next/dynamic';
import Hero from './Hero';
import Marquee from './Marquee';
import IntroductionSection from './IntroductionSection';
import ServicesSection from './ServicesSection';
import WhyChooseSection from './WhyChooseSection';
import PortfolioSection from './PortfolioSection';
import ServiceAreaSection from './ServiceAreaSection';

const TestimonialsSection = dynamic(() => import('./TestimonialsSection'));
const FaqSection = dynamic(() => import('./FaqSection'));
const ContactSection = dynamic(() => import('./ContactSection'));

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
