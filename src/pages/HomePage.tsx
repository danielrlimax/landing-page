import { Hero } from '../components/Hero';
import { Services } from '../components/Services';
import { About } from '../components/About';
import { Results } from '../components/Results';
import { CtaBanner } from '../components/CtaBanner';
import { Testimonials } from '../components/Testimonials';
import { Contact } from '../components/Contact';

export function HomePage() {
  return (
    <main>
      <Hero />
      <Services />
      <About />
      <Results />
      <CtaBanner />
      <Testimonials />
      <Contact />
    </main>
  );
}
