import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Expertise from '@/components/Expertise';
import About from '@/components/About';
import Portfolio from '@/components/Portfolio';
import Process from '@/components/Process';
import Pricing from '@/components/Pricing';
import Testimonials from '@/components/Testimonials';
import Faq from '@/components/Faq';
import Contact from '@/components/Contact';
import { usePageMeta } from '@/lib/usePageMeta';

export default function HomePage() {
  usePageMeta(
    'Suraj Negi | Web Developer & Digital Marketing Strategist',
    'Web development, SEO, performance marketing, and lead generation solutions for growing businesses by Suraj Negi.',
    '/'
  );

  return (
    <>
      <Hero />
      <Services />
      <Expertise />
      <About />
      <Portfolio />
      <Process />
      <Pricing />
      <Testimonials />
      <Faq />
      <Contact showLeftInfo />
    </>
  );
}