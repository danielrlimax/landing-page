import { useState } from 'react';
import { PageLayout } from '../components/PageLayout';
import { AnimatedSection } from '../components/AnimatedSection';
import { WhatsAppIcon } from '../components/Icons';
import { MapPin, Phone, Clock, Mail, Send, CheckCircle2, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const contactInfo = [
  { icon: MapPin, title: 'Endereço', lines: ['Av. Paulista, 1000 — 12º andar', 'São Paulo, SP — CEP 01310-100'] },
  { icon: Phone, title: 'Telefone', lines: ['(11) 99999-9999', '(11) 3333-3333'] },
  { icon: Clock, title: 'Horário', lines: ['Seg a Sex: 8h às 19h', 'Sáb: 8h às 13h'] },
  { icon: Mail, title: 'E-mail', lines: ['contato@clinicasorrir.com.br'] },
];

export function ContatoPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <PageLayout
      title="Entre em Contato"
      subtitle="Para agendamentos, use o WhatsApp. Para assuntos corporativos, utilize o formulário abaixo."
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 mb-16">
        {/* WhatsApp + Info */}
        <AnimatedSection>
          <div className="bg-accent-light rounded-3xl p-8 md:p-10 mb-8">
            <div className="w-14 h-14 rounded-2xl bg-[#25D366] flex items-center justify-center mb-6">
              <WhatsAppIcon size={28} className="text-white" />
            </div>
            <h3 className="text-xl font-bold text-dark mb-2">Agendamentos pelo WhatsApp</h3>
            <p className="text-muted text-sm leading-relaxed mb-6">
              Atendemos pelo WhatsApp de segunda a sexta, das 8h às 19h, e sábados das 8h às 13h. Tempo médio de resposta: 15 minutos.
            </p>
            <a
              href="https://wa.me/5511999999999?text=Olá! Gostaria de agendar uma consulta."
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 bg-[#25D366] hover:bg-[#1da851] text-white font-medium px-7 py-3.5 rounded-full transition-all duration-300 text-sm"
            >
              <WhatsAppIcon size={18} />
              Chamar no WhatsApp
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          <div className="space-y-5">
            {contactInfo.map((item) => (
              <div key={item.title} className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                  <item.icon size={18} className="text-accent" strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-dark mb-0.5">{item.title}</h4>
                  {item.lines.map((line) => (
                    <p key={line} className="text-sm text-muted">{line}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* Professional Form */}
        <AnimatedSection delay={0.15}>
          <div className="bg-surface rounded-3xl p-6 md:p-10 h-full">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div key="s" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
                  className="flex flex-col items-center justify-center text-center h-full min-h-[400px]">
                  <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mb-6">
                    <CheckCircle2 size={32} className="text-accent" />
                  </div>
                  <h3 className="text-2xl font-bold text-dark mb-3">Mensagem enviada!</h3>
                  <p className="text-muted text-base max-w-sm">Retornaremos em breve.</p>
                </motion.div>
              ) : (
                <motion.form key="f" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onSubmit={handleSubmit}>
                  <h3 className="text-lg font-bold text-dark mb-1">Contato profissional</h3>
                  <p className="text-sm text-muted mb-6">Para parcerias, fornecedores e assuntos corporativos.</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-dark mb-1.5 ml-1">Nome</label>
                      <input type="text" required placeholder="Seu nome" className="w-full px-4 py-3 bg-white border border-black/[0.08] rounded-xl text-sm text-dark placeholder:text-black/30 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-dark mb-1.5 ml-1">Empresa</label>
                      <input type="text" placeholder="Nome da empresa" className="w-full px-4 py-3 bg-white border border-black/[0.08] rounded-xl text-sm text-dark placeholder:text-black/30 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all" />
                    </div>
                  </div>
                  <div className="mt-4">
                    <label className="block text-xs font-medium text-dark mb-1.5 ml-1">E-mail</label>
                    <input type="email" required placeholder="seu@email.com" className="w-full px-4 py-3 bg-white border border-black/[0.08] rounded-xl text-sm text-dark placeholder:text-black/30 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all" />
                  </div>
                  <div className="mt-4">
                    <label className="block text-xs font-medium text-dark mb-1.5 ml-1">Mensagem</label>
                    <textarea rows={4} placeholder="Descreva o assunto..." className="w-full px-4 py-3 bg-white border border-black/[0.08] rounded-xl text-sm text-dark placeholder:text-black/30 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all resize-none" />
                  </div>
                  <button type="submit" className="mt-6 w-full sm:w-auto group inline-flex items-center justify-center gap-2 bg-dark hover:bg-dark/90 text-white font-medium px-8 py-3.5 rounded-full transition-all duration-300 text-sm">
                    Enviar <Send size={14} className="group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </AnimatedSection>
      </div>

      {/* Map */}
      <AnimatedSection>
        <div className="rounded-3xl overflow-hidden h-64 md:h-96 border border-black/[0.04]">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.1975270916513!2d-46.65512768502287!3d-23.56318978468098!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8da0aa315%3A0xd59f9431f2c9776a!2sAv.%20Paulista%2C%20S%C3%A3o%20Paulo%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1630000000000!5m2!1spt-BR!2sbr"
            width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Localização" />
        </div>
      </AnimatedSection>
    </PageLayout>
  );
}
