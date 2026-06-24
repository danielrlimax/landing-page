import { AnimatedSection } from './AnimatedSection';
import { TrendingUp, Eye, Zap } from 'lucide-react';

const EQUIP_IMAGE = 'https://images.pexels.com/photos/6629415/pexels-photo-6629415.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200';
const SMILE_IMAGE = 'https://images.pexels.com/photos/3762402/pexels-photo-3762402.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940';
const PATIENT_IMAGE = 'https://images.pexels.com/photos/7803063/pexels-photo-7803063.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200';

const features = [
  { icon: Eye, title: 'Scanner intraoral 3D', description: 'Moldagem digital sem desconforto. Imagens precisas em minutos.' },
  { icon: Zap, title: 'Laser de alta potência', description: 'Procedimentos mais rápidos, menos dor e recuperação acelerada.' },
  { icon: TrendingUp, title: 'Planejamento digital', description: 'Veja o resultado antes de começar com simulação digital do seu sorriso.' },
];

export function Results() {
  return (
    <section id="resultados" className="py-20 md:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <AnimatedSection className="text-center max-w-2xl mx-auto mb-14 md:mb-20">
          <p className="text-accent font-medium text-sm tracking-wide uppercase mb-3">Tecnologia</p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-dark">
            Tecnologia que transforma resultados
          </h2>
          <p className="mt-4 md:mt-5 text-muted text-base md:text-lg leading-relaxed">
            Investimos nas melhores tecnologias para oferecer precisão, conforto e resultados previsíveis.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          <AnimatedSection delay={0.1} className="lg:col-span-2 lg:row-span-2">
            <div className="relative rounded-3xl overflow-hidden h-64 md:h-full min-h-[300px] group">
              <img src={EQUIP_IMAGE} alt="Equipamento dental moderno" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <p className="text-white/70 text-xs uppercase tracking-wider mb-1">Equipamentos</p>
                <h3 className="text-white text-lg md:text-2xl font-bold">Equipamentos de última geração</h3>
                <p className="text-white/70 text-sm mt-2 max-w-md">
                  Cada detalhe da nossa clínica foi pensado para oferecer o melhor em diagnóstico e tratamento.
                </p>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="relative rounded-3xl overflow-hidden h-48 md:h-full min-h-[200px] group">
              <img src={SMILE_IMAGE} alt="Sorriso bonito" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
                <p className="text-white text-sm md:text-base font-semibold">Sorrisos transformados</p>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.3}>
            <div className="relative rounded-3xl overflow-hidden h-48 md:h-full min-h-[200px] group">
              <img src={PATIENT_IMAGE} alt="Paciente sorrindo" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
                <p className="text-white text-sm md:text-base font-semibold">Conforto em cada etapa</p>
              </div>
            </div>
          </AnimatedSection>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mt-14 md:mt-20">
          {features.map((f, i) => (
            <AnimatedSection key={f.title} delay={i * 0.1}>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                  <f.icon size={18} className="text-accent" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="font-semibold text-dark text-sm md:text-base">{f.title}</h3>
                  <p className="text-sm text-muted mt-1 leading-relaxed">{f.description}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
