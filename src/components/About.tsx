import { Monitor, Users, Award, Clock } from 'lucide-react';
import { AnimatedSection, StaggerContainer, StaggerItem } from './AnimatedSection';

const stats = [
  { icon: Users, value: '+2.000', label: 'Pacientes atendidos' },
  { icon: Award, value: '15 anos', label: 'De experiência' },
  { icon: Monitor, value: '100%', label: 'Digital' },
  { icon: Clock, value: '4.9★', label: 'No Google' },
];

const ABOUT_IMAGE = 'https://images.pexels.com/photos/6627476/pexels-photo-6627476.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200';

export function About() {
  return (
    <section id="sobre" className="py-20 md:py-32 bg-surface">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <AnimatedSection direction="left" className="order-2 lg:order-1">
            <div className="relative">
              <div className="rounded-3xl overflow-hidden aspect-[4/3]">
                <img
                  src={ABOUT_IMAGE}
                  alt="Dentista atendendo paciente"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="absolute -bottom-6 -right-2 md:-right-6 bg-white rounded-2xl shadow-xl shadow-black/[0.08] p-5 md:p-6 max-w-[220px]">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                    <Award size={18} className="text-accent" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-dark">CRO Ativo</p>
                    <p className="text-xs text-muted">Equipe certificada</p>
                  </div>
                </div>
                <div className="w-full bg-accent/10 rounded-full h-1.5">
                  <div className="bg-accent rounded-full h-1.5 w-[95%]" />
                </div>
                <p className="text-xs text-muted mt-2">95% de satisfação</p>
              </div>
            </div>
          </AnimatedSection>

          <div className="order-1 lg:order-2">
            <AnimatedSection>
              <p className="text-accent font-medium text-sm tracking-wide uppercase mb-3">
                Sobre nós
              </p>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-dark leading-tight">
                Uma nova forma de cuidar do seu sorriso
              </h2>
              <p className="mt-5 md:mt-6 text-muted text-base md:text-lg leading-relaxed">
                Na Clínica Sorrir, acreditamos que a odontologia vai além do tratamento. 
                É sobre acolhimento, confiança e resultados que transformam vidas.
              </p>
              <p className="mt-4 text-muted text-base md:text-lg leading-relaxed">
                Nossa equipe combina anos de experiência com tecnologia de ponta para 
                oferecer tratamentos personalizados em um ambiente projetado para o seu conforto.
              </p>
            </AnimatedSection>

            <StaggerContainer className="grid grid-cols-2 gap-4 mt-10 md:mt-12">
              {stats.map((stat) => (
                <StaggerItem key={stat.label}>
                  <div className="bg-white rounded-2xl p-5 border border-black/[0.04]">
                    <stat.icon size={18} className="text-accent mb-3" strokeWidth={1.5} />
                    <p className="text-xl md:text-2xl font-bold text-dark">{stat.value}</p>
                    <p className="text-xs md:text-sm text-muted mt-0.5">{stat.label}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
