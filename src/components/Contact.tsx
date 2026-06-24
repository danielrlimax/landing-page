import { useState } from 'react';
import { MapPin, Phone, Clock, Mail, Send, CheckCircle2, ArrowRight } from 'lucide-react';
import { AnimatedSection } from './AnimatedSection';
import { motion, AnimatePresence } from 'framer-motion';
import { WhatsAppIcon } from './Icons';

const contactInfo = [
  {
    icon: MapPin,
    title: 'Endereço',
    lines: ['Av. Paulista, 1000 — 12º andar', 'São Paulo, SP — CEP 01310-100'],
  },
  {
    icon: Phone,
    title: 'Telefone',
    lines: ['(11) 99999-9999', '(11) 3333-3333'],
  },
  {
    icon: Clock,
    title: 'Horário',
    lines: ['Seg a Sex: 8h às 19h', 'Sáb: 8h às 13h'],
  },
  {
    icon: Mail,
    title: 'E-mail',
    lines: ['contato@clinicasorrir.com.br'],
  },
];

export function Contact() {
  return (
    <section id="contato" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <AnimatedSection className="text-center max-w-2xl mx-auto mb-14 md:mb-20">
          <p className="text-accent font-medium text-sm tracking-wide uppercase mb-3">
            Contato
          </p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-dark">
            Fale conosco
          </h2>
          <p className="mt-4 md:mt-5 text-muted text-base md:text-lg leading-relaxed">
            Para agendamentos e dúvidas sobre tratamentos, atendemos pelo WhatsApp. Rápido, prático e direto.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* WhatsApp CTA + Contact Info */}
          <AnimatedSection direction="left">
            {/* Main WhatsApp card */}
            <div className="bg-accent-light rounded-3xl p-8 md:p-10 mb-8">
              <div className="w-14 h-14 rounded-2xl bg-[#25D366] flex items-center justify-center mb-6">
                <WhatsAppIcon size={28} className="text-white" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-dark mb-3">
                Agende pelo WhatsApp
              </h3>
              <p className="text-muted text-sm md:text-base leading-relaxed mb-6">
                A forma mais rápida de agendar sua consulta. Nosso time responde em até 15 minutos no horário comercial.
              </p>
              <a
                href="https://wa.me/5511999999999?text=Olá! Gostaria de agendar uma consulta."
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 bg-[#25D366] hover:bg-[#1da851] text-white font-medium px-7 py-3.5 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-[#25D366]/20 text-sm md:text-base"
              >
                <WhatsAppIcon size={18} />
                Iniciar conversa
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            {/* Contact details */}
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

          {/* Professional contact form */}
          <AnimatedSection direction="right">
            <ProfessionalForm />
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

function ProfessionalForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <div className="bg-surface rounded-3xl p-6 md:p-10 h-full">
      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex flex-col items-center justify-center text-center h-full min-h-[400px]"
          >
            <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mb-6">
              <CheckCircle2 size={32} className="text-accent" />
            </div>
            <h3 className="text-2xl font-bold text-dark mb-3">
              Mensagem enviada!
            </h3>
            <p className="text-muted text-base max-w-sm">
              Recebemos sua mensagem e entraremos em contato em breve.
            </p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
          >
            <div className="mb-6">
              <h3 className="text-lg font-bold text-dark mb-1">
                Contato profissional
              </h3>
              <p className="text-sm text-muted">
                Para parcerias, fornecedores e assuntos corporativos.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-dark mb-1.5 ml-1">Nome</label>
                <input type="text" required placeholder="Seu nome"
                  className="w-full px-4 py-3 bg-white border border-black/[0.08] rounded-xl text-sm text-dark placeholder:text-black/30 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all" />
              </div>
              <div>
                <label className="block text-xs font-medium text-dark mb-1.5 ml-1">Empresa</label>
                <input type="text" placeholder="Nome da empresa"
                  className="w-full px-4 py-3 bg-white border border-black/[0.08] rounded-xl text-sm text-dark placeholder:text-black/30 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all" />
              </div>
            </div>
            <div className="mt-4">
              <label className="block text-xs font-medium text-dark mb-1.5 ml-1">E-mail</label>
              <input type="email" required placeholder="seu@email.com"
                className="w-full px-4 py-3 bg-white border border-black/[0.08] rounded-xl text-sm text-dark placeholder:text-black/30 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all" />
            </div>
            <div className="mt-4">
              <label className="block text-xs font-medium text-dark mb-1.5 ml-1">Assunto</label>
              <select
                className="w-full px-4 py-3 bg-white border border-black/[0.08] rounded-xl text-sm text-dark focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all appearance-none"
                defaultValue=""
              >
                <option value="" disabled>Selecione</option>
                <option>Parceria comercial</option>
                <option>Fornecedor</option>
                <option>Imprensa</option>
                <option>Trabalhe conosco</option>
                <option>Outro</option>
              </select>
            </div>
            <div className="mt-4">
              <label className="block text-xs font-medium text-dark mb-1.5 ml-1">Mensagem</label>
              <textarea rows={4} placeholder="Descreva o assunto..."
                className="w-full px-4 py-3 bg-white border border-black/[0.08] rounded-xl text-sm text-dark placeholder:text-black/30 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all resize-none" />
            </div>
            <button type="submit"
              className="mt-6 w-full sm:w-auto group inline-flex items-center justify-center gap-2 bg-dark hover:bg-dark/90 text-white font-medium px-8 py-3.5 rounded-full transition-all duration-300 text-sm">
              Enviar mensagem
              <Send size={14} className="group-hover:translate-x-0.5 transition-transform" />
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
