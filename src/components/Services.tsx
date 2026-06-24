import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { StaggerContainer, StaggerItem, AnimatedSection } from './AnimatedSection';
import { services } from '../data/services';

export function Services() {
  return (
    <section id="servicos" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <AnimatedSection className="text-center max-w-2xl mx-auto mb-14 md:mb-20">
          <p className="text-accent font-medium text-sm tracking-wide uppercase mb-3">
            Nossos Serviços
          </p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-dark">
            Cuidado completo para o seu sorriso
          </h2>
          <p className="mt-4 md:mt-5 text-muted text-base md:text-lg leading-relaxed">
            Oferecemos tratamentos de excelência com tecnologia avançada e uma equipe dedicada ao seu bem-estar.
          </p>
        </AnimatedSection>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {services.map((service) => (
            <StaggerItem key={service.id}>
              <div id={service.id} className="group relative p-6 md:p-8 rounded-2xl md:rounded-3xl border border-black/[0.04] bg-surface/50 hover:bg-white hover:shadow-xl hover:shadow-black/[0.04] transition-all duration-500 h-full flex flex-col scroll-mt-24">
                <div className="w-11 h-11 md:w-12 md:h-12 rounded-2xl bg-accent/10 group-hover:bg-accent flex items-center justify-center transition-all duration-500 mb-5 md:mb-6">
                  <service.icon
                    size={20}
                    className="text-accent group-hover:text-white transition-colors duration-500"
                    strokeWidth={1.5}
                  />
                </div>

                <h3 className="text-base md:text-lg font-semibold text-dark mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed flex-grow">
                  {service.shortDescription}
                </p>

                <Link
                  to={`/servicos/${service.id}`}
                  onClick={() => window.scrollTo(0, 0)}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-dark transition-colors group/link"
                >
                  Saiba mais
                  <ArrowRight size={14} className="group-hover/link:translate-x-0.5 transition-transform" />
                </Link>

                <div className="absolute top-0 right-0 w-16 h-16 rounded-tr-2xl md:rounded-tr-3xl overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-accent/5 to-transparent" />
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
