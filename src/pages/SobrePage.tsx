import { PageLayout } from '../components/PageLayout';
import { AnimatedSection, StaggerContainer, StaggerItem } from '../components/AnimatedSection';
import { Heart, Target, Eye, Users, Award, Monitor, Clock } from 'lucide-react';

const values = [
  { icon: Heart, title: 'Humanização', description: 'Cada paciente é único. Tratamos pessoas, não apenas dentes. Ouvimos suas necessidades e respeitamos seus medos e expectativas.' },
  { icon: Target, title: 'Excelência', description: 'Buscamos os melhores resultados em cada procedimento, com protocolos rigorosos de qualidade e materiais de primeira linha.' },
  { icon: Eye, title: 'Transparência', description: 'Explicamos cada etapa do tratamento, apresentamos alternativas e você decide junto conosco o melhor caminho.' },
];

const stats = [
  { icon: Users, value: '+2.000', label: 'Pacientes atendidos' },
  { icon: Award, value: '15 anos', label: 'De experiência' },
  { icon: Monitor, value: '100%', label: 'Fluxo digital' },
  { icon: Clock, value: '4.9★', label: 'Avaliação no Google' },
];

export function SobrePage() {
  return (
    <PageLayout
      title="Sobre a Clínica Sorrir"
      subtitle="Conheça nossa história, valores e o que nos diferencia na odontologia."
    >
      {/* History */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-20 md:mb-28">
        <AnimatedSection>
          <div className="rounded-3xl overflow-hidden aspect-[4/3]">
            <img
              src="https://images.pexels.com/photos/4269277/pexels-photo-4269277.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
              alt="Interior da clínica"
              className="w-full h-full object-cover"
            />
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.15}>
          <p className="text-accent font-medium text-sm tracking-wide uppercase mb-3">
            Nossa história
          </p>
          <h2 className="text-2xl md:text-4xl font-bold tracking-tight text-dark leading-tight mb-6">
            15 anos transformando sorrisos em São Paulo
          </h2>
          <div className="space-y-4 text-muted text-base leading-relaxed">
            <p>
              A Clínica Sorrir nasceu em 2010 com um propósito claro: oferecer odontologia de excelência em um ambiente acolhedor e humano. Fundada pela Dra. Ana Paula Ferreira, a clínica começou como um consultório individual e cresceu para se tornar referência na região.
            </p>
            <p>
              Ao longo dos anos, investimos continuamente em tecnologia, formação e infraestrutura. Hoje contamos com equipamentos de última geração, como scanner intraoral 3D, laser de alta potência e sistema de planejamento digital do sorriso.
            </p>
            <p>
              Nossa filosofia sempre foi a mesma: tratar cada paciente como gostaríamos de ser tratados. Com transparência, cuidado e compromisso com resultados excepcionais.
            </p>
          </div>
        </AnimatedSection>
      </div>

      {/* Values */}
      <AnimatedSection className="mb-14 md:mb-16">
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-dark text-center mb-12">
          Nossos valores
        </h2>
      </AnimatedSection>

      <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-20 md:mb-28">
        {values.map((v) => (
          <StaggerItem key={v.title}>
            <div className="bg-surface rounded-2xl p-8 h-full">
              <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center mb-5">
                <v.icon size={22} className="text-accent" strokeWidth={1.5} />
              </div>
              <h3 className="text-lg font-bold text-dark mb-2">{v.title}</h3>
              <p className="text-sm text-muted leading-relaxed">{v.description}</p>
            </div>
          </StaggerItem>
        ))}
      </StaggerContainer>

      {/* Stats */}
      <AnimatedSection>
        <div className="bg-dark rounded-3xl p-8 md:p-14">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <stat.icon size={22} className="text-accent mx-auto mb-3" strokeWidth={1.5} />
                <p className="text-2xl md:text-3xl font-bold text-white">{stat.value}</p>
                <p className="text-sm text-white/50 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>
    </PageLayout>
  );
}
