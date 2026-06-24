import { motion } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';

const CLINIC_IMAGE = 'https://images.pexels.com/photos/4269277/pexels-photo-4269277.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200';

export function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-end md:items-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={CLINIC_IMAGE}
          alt="Clínica moderna"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-white/40 md:via-white/80 md:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-white/60 md:from-transparent md:to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto px-5 md:px-8 w-full pt-32 pb-20 md:py-0">
        <div className="max-w-xl lg:max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="inline-flex items-center gap-2 bg-accent-light/80 backdrop-blur-sm rounded-full px-4 py-1.5 mb-6 md:mb-8"
          >
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={12} className="fill-accent text-accent" />
              ))}
            </div>
            <span className="text-xs font-medium text-accent-dark">+2.000 pacientes satisfeitos</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] text-dark"
          >
            Seu sorriso{' '}
            <span className="text-accent">merece</span>{' '}
            o melhor.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="mt-5 md:mt-7 text-base md:text-lg text-muted leading-relaxed max-w-md"
          >
            Tecnologia de ponta e cuidado humanizado para transformar a saúde do seu sorriso. Uma experiência diferente de tudo que você já viveu.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="mt-8 md:mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4"
          >
            <a
              href="https://wa.me/5511999999999?text=Olá! Gostaria de agendar uma avaliação."
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-dark text-white font-medium px-7 py-3.5 md:py-4 rounded-full transition-all duration-300 hover:shadow-xl hover:shadow-accent/20 text-sm md:text-base"
            >
              Agende sua avaliação
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#servicos"
              className="inline-flex items-center justify-center gap-2 bg-white/80 hover:bg-white border border-black/10 text-dark font-medium px-7 py-3.5 md:py-4 rounded-full transition-all duration-200 text-sm md:text-base backdrop-blur-sm"
            >
              Conheça nossos serviços
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 1 }}
            className="mt-10 md:mt-14 flex items-center gap-6 md:gap-8"
          >
            <div className="flex -space-x-2">
              <div className="w-8 h-8 md:w-9 md:h-9 rounded-full bg-accent/20 border-2 border-white overflow-hidden">
                <img src="https://images.pexels.com/photos/3762453/pexels-photo-3762453.jpeg?auto=compress&cs=tinysrgb&dpr=1&fit=crop&h=80&w=80" alt="" className="w-full h-full object-cover" />
              </div>
              <div className="w-8 h-8 md:w-9 md:h-9 rounded-full bg-accent/10 border-2 border-white overflow-hidden">
                <img src="https://images.pexels.com/photos/3845550/pexels-photo-3845550.jpeg?auto=compress&cs=tinysrgb&dpr=1&fit=crop&h=80&w=80" alt="" className="w-full h-full object-cover" />
              </div>
              <div className="w-8 h-8 md:w-9 md:h-9 rounded-full bg-accent/10 border-2 border-white overflow-hidden">
                <img src="https://images.pexels.com/photos/7803063/pexels-photo-7803063.jpeg?auto=compress&cs=tinysrgb&dpr=1&fit=crop&h=80&w=80" alt="" className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="text-xs md:text-sm text-muted">
              <span className="font-semibold text-dark">4.9/5</span> — Avaliação no Google
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
