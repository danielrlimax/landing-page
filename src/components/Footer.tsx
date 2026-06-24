import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SocialIcon, WhatsAppIcon } from './Icons';
import { services } from '../data/services';

const socialLinks = [
  { name: 'instagram', href: '#', label: 'Instagram' },
  { name: 'facebook', href: '#', label: 'Facebook' },
  { name: 'linkedin', href: '#', label: 'LinkedIn' },
];

const clinicLinks = [
  { label: 'Sobre nós', to: '/sobre' },
  { label: 'Equipe', to: '/equipe' },
  { label: 'Contato', to: '/contato' },
  { label: 'Horários', to: '/horarios' },
  { label: 'Como chegar', to: '/como-chegar' },
];

const legalLinks = [
  { label: 'Política de Privacidade', to: '/politica-de-privacidade' },
  { label: 'Termos de Uso', to: '/termos-de-uso' },
];

export function Footer() {
  return (
    <footer className="bg-dark text-white">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="py-14 md:py-20 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-12 gap-8 md:gap-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-4 lg:col-span-4 mb-2 lg:mb-0">
            <Link to="/" className="flex items-center gap-2.5 mb-5">
              <div className="w-8 h-8 rounded-xl bg-accent flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 5.5c-1.5-2-4-2.5-5.5-1s-2 4.5 0 7c1.5 1.9 3.5 3.7 5.5 5.5 2-1.8 4-3.6 5.5-5.5 2-2.5 1.5-5.5 0-7s-4-1-5.5 1z" />
                </svg>
              </div>
              <span className="text-lg font-bold">Sorrir</span>
            </Link>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs mb-6">
              Odontologia de excelência com tecnologia de ponta e atendimento humanizado. 
              Seu sorriso é nossa prioridade.
            </p>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/5511999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1da851] text-white text-sm font-medium px-5 py-2.5 rounded-full transition-all duration-300 mb-6"
            >
              <WhatsAppIcon size={16} />
              Fale conosco
            </a>

            <div className="flex gap-3">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-xl bg-white/5 hover:bg-accent flex items-center justify-center transition-all duration-300"
                >
                  <SocialIcon name={s.name} />
                </a>
              ))}
            </div>
          </div>

          {/* Serviços */}
          <div className="col-span-1 lg:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white/30 mb-4">
              Serviços
            </h4>
            <ul className="space-y-2.5">
              {services.map((s) => (
                <li key={s.id}>
                  <Link
                    to={`/servicos/${s.id}`}
                    onClick={() => window.scrollTo(0, 0)}
                    className="text-sm text-white/50 hover:text-white transition-colors duration-200 inline-flex items-center gap-1 group"
                  >
                    {s.title}
                    <ArrowUpRight size={10} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* A Clínica */}
          <div className="col-span-1 lg:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white/30 mb-4">
              A Clínica
            </h4>
            <ul className="space-y-2.5">
              {clinicLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    onClick={() => window.scrollTo(0, 0)}
                    className="text-sm text-white/50 hover:text-white transition-colors duration-200 inline-flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowUpRight size={10} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className="col-span-2 md:col-span-2 lg:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white/30 mb-4">
              Legal
            </h4>
            <ul className="space-y-2.5">
              {legalLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    onClick={() => window.scrollTo(0, 0)}
                    className="text-sm text-white/50 hover:text-white transition-colors duration-200 inline-flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowUpRight size={10} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>

            {/* Contact info in footer */}
            <div className="mt-8 space-y-2">
              <p className="text-xs text-white/30 uppercase tracking-wider font-semibold mb-3">Contato</p>
              <p className="text-sm text-white/50">(11) 99999-9999</p>
              <p className="text-sm text-white/50">(11) 3333-3333</p>
              <p className="text-sm text-white/50">contato@clinicasorrir.com.br</p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-6 border-t border-white/[0.06] flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/30">
            © {new Date().getFullYear()} Clínica Sorrir. Todos os direitos reservados.
          </p>
          <p className="text-xs text-white/30">
            CRO-SP 00000 · Responsável Técnico: Dr. Nome Sobrenome — CRO-SP 00000
          </p>
        </div>
      </div>
    </footer>
  );
}
