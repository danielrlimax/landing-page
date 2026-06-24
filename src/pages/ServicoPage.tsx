import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { AnimatedSection } from '../components/AnimatedSection';
import { WhatsAppIcon } from '../components/Icons';
import { services } from '../data/services';

export function ServicoPage() {
  const { id } = useParams<{ id: string }>();
  const service = services.find((s) => s.id === id);

  if (!service) {
    return <Navigate to="/" replace />;
  }

  const otherServices = services.filter((s) => s.id !== id).slice(0, 3);

  return (
    <div className="pt-20 md:pt-24">
      {/* Header with image */}
      <div className="relative h-64 md:h-96 overflow-hidden">
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-dark/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 max-w-7xl mx-auto px-5 md:px-8 pb-8 md:pb-12">
          <Link
            to="/#servicos"
            className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors mb-4 group"
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" />
            Voltar aos serviços
          </Link>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <service.icon size={24} className="text-white" strokeWidth={1.5} />
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
              {service.title}
            </h1>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
          {/* Main content */}
          <div className="lg:col-span-2">
            <AnimatedSection>
              <h2 className="text-xl md:text-2xl font-bold text-dark mb-4">
                Sobre o tratamento
              </h2>
              <p className="text-muted text-base leading-relaxed mb-10">
                {service.longDescription}
              </p>

              <h3 className="text-lg font-bold text-dark mb-4">
                Benefícios
              </h3>
              <ul className="space-y-3 mb-10">
                {service.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-accent/10 flex items-center justify-center shrink-0 mt-0.5">
                      <Check size={12} className="text-accent" strokeWidth={2.5} />
                    </div>
                    <span className="text-sm text-muted leading-relaxed">{benefit}</span>
                  </li>
                ))}
              </ul>
            </AnimatedSection>
          </div>

          {/* Sidebar */}
          <div>
            <AnimatedSection delay={0.15}>
              {/* CTA card */}
              <div className="bg-accent-light rounded-3xl p-8 sticky top-28 mb-8">
                <h3 className="text-lg font-bold text-dark mb-2">
                  Agendar {service.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed mb-6">
                  Faça uma avaliação sem compromisso. Nossa equipe vai orientar você sobre as melhores opções de tratamento.
                </p>
                <a
                  href={`https://wa.me/5511999999999?text=Olá! Tenho interesse no serviço de ${service.title}. Gostaria de agendar uma avaliação.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group w-full inline-flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#1da851] text-white font-medium px-6 py-3.5 rounded-full transition-all duration-300 text-sm"
                >
                  <WhatsAppIcon size={18} />
                  Agendar pelo WhatsApp
                  <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                </a>
                <a
                  href="tel:+5511999999999"
                  className="w-full inline-flex items-center justify-center gap-2 bg-white text-dark border border-black/[0.08] font-medium px-6 py-3 rounded-full transition-all text-sm mt-3"
                >
                  Ligar: (11) 99999-9999
                </a>
              </div>
            </AnimatedSection>
          </div>
        </div>

        {/* Other services */}
        <AnimatedSection className="mt-16 md:mt-24">
          <h3 className="text-xl font-bold text-dark mb-6">Outros serviços</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {otherServices.map((s) => (
              <Link
                key={s.id}
                to={`/servicos/${s.id}`}
                className="group bg-surface rounded-2xl p-6 hover:bg-white hover:shadow-lg hover:shadow-black/[0.04] transition-all duration-500"
              >
                <div className="w-10 h-10 rounded-xl bg-accent/10 group-hover:bg-accent flex items-center justify-center transition-all duration-500 mb-4">
                  <s.icon size={18} className="text-accent group-hover:text-white transition-colors duration-500" strokeWidth={1.5} />
                </div>
                <h4 className="text-sm font-semibold text-dark mb-1">{s.title}</h4>
                <p className="text-xs text-muted line-clamp-2">{s.shortDescription}</p>
              </Link>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
