import { ArrowRight } from 'lucide-react';
import { AnimatedSection } from './AnimatedSection';
import { WhatsAppIcon } from './Icons';

export function CtaBanner() {
  return (
    <section className="py-20 md:py-28 bg-dark relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />

      <div className="relative max-w-4xl mx-auto px-5 md:px-8 text-center">
        <AnimatedSection>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
            O primeiro passo para um novo sorriso{' '}
            <span className="text-accent">começa aqui.</span>
          </h2>
          <p className="mt-5 md:mt-6 text-white/50 text-base md:text-lg leading-relaxed max-w-xl mx-auto">
            Agende uma avaliação sem compromisso e descubra como podemos transformar o seu sorriso com segurança e excelência.
          </p>
          <div className="mt-8 md:mt-10 flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="https://wa.me/5511999999999?text=Olá! Gostaria de agendar uma avaliação."
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#1da851] text-white font-medium px-8 py-4 rounded-full transition-all duration-300 hover:shadow-xl hover:shadow-[#25D366]/30 text-sm md:text-base"
            >
              <WhatsAppIcon size={18} />
              Chamar no WhatsApp
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="tel:+5511999999999"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 text-white border border-white/10 font-medium px-8 py-4 rounded-full transition-all duration-200 text-sm md:text-base backdrop-blur-sm"
            >
              Ligar agora
            </a>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
