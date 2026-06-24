import { PageLayout } from '../components/PageLayout';
import { AnimatedSection } from '../components/AnimatedSection';
import { MapPin, Car, TrainFront, Bus, Accessibility } from 'lucide-react';

const directions = [
  {
    icon: TrainFront,
    title: 'Metrô',
    description: 'Estação Trianon-Masp (Linha 2 - Verde) — 3 minutos a pé. Saída pela Av. Paulista, caminhe em direção ao número 1000.',
  },
  {
    icon: Bus,
    title: 'Ônibus',
    description: 'Diversas linhas param na Av. Paulista. Os pontos mais próximos ficam em frente ao nº 1000 e ao nº 1050.',
  },
  {
    icon: Car,
    title: 'Carro',
    description: 'Estacionamento conveniado no subsolo do edifício com tarifa especial para pacientes. Entrada pela Alameda Santos.',
  },
  {
    icon: Accessibility,
    title: 'Acessibilidade',
    description: 'O edifício possui rampa de acesso, elevadores adaptados e banheiros acessíveis. Nossa clínica é 100% acessível.',
  },
];

export function ComoChegarPage() {
  return (
    <PageLayout
      title="Como Chegar"
      subtitle="Estamos localizados na Av. Paulista, uma das regiões mais acessíveis de São Paulo."
    >
      {/* Address card */}
      <AnimatedSection className="mb-10">
        <div className="bg-accent-light rounded-3xl p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center gap-5">
          <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center shrink-0">
            <MapPin size={24} className="text-accent" strokeWidth={1.5} />
          </div>
          <div>
            <h2 className="text-lg font-bold text-dark mb-1">Clínica Sorrir</h2>
            <p className="text-base text-muted">
              Av. Paulista, 1000 — 12º andar, Sala 1201<br />
              Bela Vista, São Paulo — SP, CEP 01310-100
            </p>
          </div>
        </div>
      </AnimatedSection>

      {/* Map */}
      <AnimatedSection className="mb-12">
        <div className="rounded-3xl overflow-hidden h-64 md:h-[450px] border border-black/[0.04]">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.1975270916513!2d-46.65512768502287!3d-23.56318978468098!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8da0aa315%3A0xd59f9431f2c9776a!2sAv.%20Paulista%2C%20S%C3%A3o%20Paulo%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1630000000000!5m2!1spt-BR!2sbr"
            width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Localização" />
        </div>
      </AnimatedSection>

      {/* Directions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {directions.map((d, i) => (
          <AnimatedSection key={d.title} delay={i * 0.1}>
            <div className="bg-surface rounded-2xl p-7 h-full">
              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                <d.icon size={20} className="text-accent" strokeWidth={1.5} />
              </div>
              <h3 className="text-base font-bold text-dark mb-2">{d.title}</h3>
              <p className="text-sm text-muted leading-relaxed">{d.description}</p>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </PageLayout>
  );
}
