import { Star, Quote } from 'lucide-react';
import { AnimatedSection, StaggerContainer, StaggerItem } from './AnimatedSection';

const testimonials = [
  {
    name: 'Mariana Silva',
    role: 'Paciente há 3 anos',
    text: 'A Clínica Sorrir mudou completamente minha relação com o dentista. O atendimento é acolhedor, a equipe é maravilhosa e o resultado do meu clareamento ficou incrível. Recomendo de olhos fechados!',
    rating: 5,
    avatar: 'https://images.pexels.com/photos/3762400/pexels-photo-3762400.jpeg?auto=compress&cs=tinysrgb&dpr=1&fit=crop&h=100&w=100',
  },
  {
    name: 'Ricardo Mendes',
    role: 'Paciente há 2 anos',
    text: 'Fiz meus implantes aqui e foi a melhor decisão. Desde o planejamento digital até a cirurgia, tudo foi impecável. Voltei a sorrir com confiança. Equipe extremamente profissional.',
    rating: 5,
    avatar: 'https://images.pexels.com/photos/3845550/pexels-photo-3845550.jpeg?auto=compress&cs=tinysrgb&dpr=1&fit=crop&h=100&w=100',
  },
  {
    name: 'Carolina Oliveira',
    role: 'Paciente há 1 ano',
    text: 'As lentes de contato dental ficaram perfeitas e naturais. O Dr. teve uma paciência enorme em me mostrar as simulações e entender exatamente o que eu queria. Resultado surpreendente!',
    rating: 5,
    avatar: 'https://images.pexels.com/photos/6076115/pexels-photo-6076115.jpeg?auto=compress&cs=tinysrgb&dpr=1&fit=crop&h=100&w=100',
  },
];

export function Testimonials() {
  return (
    <section id="depoimentos" className="py-20 md:py-32 bg-surface">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <AnimatedSection className="text-center max-w-2xl mx-auto mb-14 md:mb-20">
          <p className="text-accent font-medium text-sm tracking-wide uppercase mb-3">
            Depoimentos
          </p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-dark">
            Quem confia, recomenda
          </h2>
          <p className="mt-4 md:mt-5 text-muted text-base md:text-lg leading-relaxed">
            A opinião dos nossos pacientes é o nosso maior reconhecimento.
          </p>
        </AnimatedSection>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
          {testimonials.map((t) => (
            <StaggerItem key={t.name}>
              <div className="bg-white rounded-2xl md:rounded-3xl p-6 md:p-8 h-full flex flex-col border border-black/[0.04] hover:shadow-lg hover:shadow-black/[0.04] transition-all duration-500">
                <Quote size={28} className="text-accent/20 mb-4" strokeWidth={1.5} />
                <div className="flex gap-0.5 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-sm md:text-[15px] text-dark/80 leading-relaxed flex-grow">
                  "{t.text}"
                </p>
                <div className="flex items-center gap-3 mt-6 pt-6 border-t border-black/[0.05]">
                  <div className="w-10 h-10 rounded-full overflow-hidden bg-surface">
                    <img src={t.avatar} alt={t.name} className="w-full h-full object-cover" loading="lazy" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-dark">{t.name}</p>
                    <p className="text-xs text-muted">{t.role}</p>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
