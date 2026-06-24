import { PageLayout } from '../components/PageLayout';
import { AnimatedSection } from '../components/AnimatedSection';
import { Clock, AlertCircle, CalendarDays, Phone } from 'lucide-react';
import { WhatsAppIcon } from '../components/Icons';

const schedule = [
  { day: 'Segunda-feira', hours: '08:00 — 19:00', open: true },
  { day: 'Terça-feira', hours: '08:00 — 19:00', open: true },
  { day: 'Quarta-feira', hours: '08:00 — 19:00', open: true },
  { day: 'Quinta-feira', hours: '08:00 — 19:00', open: true },
  { day: 'Sexta-feira', hours: '08:00 — 19:00', open: true },
  { day: 'Sábado', hours: '08:00 — 13:00', open: true },
  { day: 'Domingo', hours: 'Fechado', open: false },
];

export function HorariosPage() {
  return (
    <PageLayout
      title="Horários de Funcionamento"
      subtitle="Confira nossos horários de atendimento e agende sua consulta."
    >
      <div className="max-w-2xl mx-auto">
        <AnimatedSection>
          {/* Schedule table */}
          <div className="bg-surface rounded-3xl p-6 md:p-10 mb-8">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                <Clock size={20} className="text-accent" strokeWidth={1.5} />
              </div>
              <div>
                <h2 className="text-lg font-bold text-dark">Horário de atendimento</h2>
                <p className="text-sm text-muted">Clínica Sorrir</p>
              </div>
            </div>

            <div className="space-y-0">
              {schedule.map((item, i) => (
                <div key={item.day}
                  className={`flex items-center justify-between py-4 ${i < schedule.length - 1 ? 'border-b border-black/[0.05]' : ''}`}
                >
                  <span className="text-sm font-medium text-dark">{item.day}</span>
                  <span className={`text-sm font-medium ${item.open ? 'text-accent' : 'text-muted'}`}>
                    {item.hours}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Info cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            <div className="bg-amber-50 border border-amber-100 rounded-2xl p-6">
              <AlertCircle size={20} className="text-amber-600 mb-3" strokeWidth={1.5} />
              <h3 className="text-sm font-bold text-dark mb-1">Feriados</h3>
              <p className="text-sm text-muted leading-relaxed">
                Em feriados nacionais e estaduais, a clínica permanece fechada. Consulte nosso WhatsApp para confirmar.
              </p>
            </div>
            <div className="bg-accent-light border border-accent-soft rounded-2xl p-6">
              <CalendarDays size={20} className="text-accent mb-3" strokeWidth={1.5} />
              <h3 className="text-sm font-bold text-dark mb-1">Agendamento</h3>
              <p className="text-sm text-muted leading-relaxed">
                Atendemos exclusivamente com hora marcada para garantir pontualidade e conforto.
              </p>
            </div>
          </div>

          {/* CTA */}
          <div className="bg-dark rounded-3xl p-8 md:p-10 text-center">
            <h3 className="text-lg font-bold text-white mb-2">Agende sua consulta</h3>
            <p className="text-white/50 text-sm mb-6">Escolha o melhor horário pelo WhatsApp.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="https://wa.me/5511999999999?text=Olá! Gostaria de agendar uma consulta."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1da851] text-white font-medium px-6 py-3 rounded-full transition-all text-sm"
              >
                <WhatsAppIcon size={16} />
                WhatsApp
              </a>
              <a
                href="tel:+5511999999999"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 text-white border border-white/10 font-medium px-6 py-3 rounded-full transition-all text-sm"
              >
                <Phone size={14} />
                Ligar agora
              </a>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </PageLayout>
  );
}
