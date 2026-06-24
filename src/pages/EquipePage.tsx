import { PageLayout } from '../components/PageLayout';
import { AnimatedSection, StaggerContainer, StaggerItem } from '../components/AnimatedSection';
import { GraduationCap } from 'lucide-react';

const team = [
  {
    name: 'Dra. Ana Paula Ferreira',
    role: 'Fundadora e Diretora Clínica',
    cro: 'CRO-SP 12345',
    specialties: ['Implantodontia', 'Prótese Dentária'],
    bio: 'Graduada pela USP com especialização em Implantodontia pela APCD. Mais de 15 anos de experiência em reabilitação oral e implantes dentários. Referência em planejamento digital do sorriso.',
    image: 'https://images.pexels.com/photos/6076115/pexels-photo-6076115.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=400',
  },
  {
    name: 'Dr. Carlos Eduardo Lima',
    role: 'Ortodontista',
    cro: 'CRO-SP 23456',
    specialties: ['Ortodontia', 'Alinhadores Invisíveis'],
    bio: 'Especialista em Ortodontia pela UNICAMP com certificação Invisalign® Diamond. Atua com alinhadores invisíveis e ortodontia digital para resultados rápidos e previsíveis.',
    image: 'https://images.pexels.com/photos/37842959/pexels-photo-37842959.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=400',
  },
  {
    name: 'Dra. Juliana Santos',
    role: 'Endodontista',
    cro: 'CRO-SP 34567',
    specialties: ['Endodontia', 'Microscopia Operatória'],
    bio: 'Mestre em Endodontia pela UNESP com treinamento em microscopia operatória. Especialista em tratamentos de canal complexos com alto índice de sucesso.',
    image: 'https://images.pexels.com/photos/20348410/pexels-photo-20348410.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=400',
  },
  {
    name: 'Dr. Marcos Oliveira',
    role: 'Periodontista',
    cro: 'CRO-SP 45678',
    specialties: ['Periodontia', 'Laserterapia'],
    bio: 'Especialista em Periodontia pela USP com foco em tratamentos gengivais e estéticos. Utiliza laserterapia para procedimentos menos invasivos e mais confortáveis.',
    image: 'https://images.pexels.com/photos/3845550/pexels-photo-3845550.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=400',
  },
];

export function EquipePage() {
  return (
    <PageLayout
      title="Nossa Equipe"
      subtitle="Profissionais dedicados, com formação de excelência e compromisso com o seu bem-estar."
    >
      <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        {team.map((member) => (
          <StaggerItem key={member.name}>
            <div className="bg-surface rounded-3xl overflow-hidden group hover:shadow-lg hover:shadow-black/[0.04] transition-all duration-500">
              <div className="grid grid-cols-1 sm:grid-cols-5">
                {/* Image */}
                <div className="sm:col-span-2 aspect-[3/4] sm:aspect-auto overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                </div>

                {/* Info */}
                <div className="sm:col-span-3 p-6 md:p-8 flex flex-col justify-center">
                  <div className="mb-4">
                    <h3 className="text-lg font-bold text-dark">{member.name}</h3>
                    <p className="text-sm text-accent font-medium">{member.role}</p>
                    <p className="text-xs text-muted mt-0.5">{member.cro}</p>
                  </div>

                  <p className="text-sm text-muted leading-relaxed mb-4">
                    {member.bio}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {member.specialties.map((s) => (
                      <span key={s} className="inline-flex items-center gap-1.5 text-xs font-medium text-accent bg-accent/10 px-3 py-1 rounded-full">
                        <GraduationCap size={12} />
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </StaggerItem>
        ))}
      </StaggerContainer>

      {/* CTA */}
      <AnimatedSection className="mt-16 text-center">
        <div className="bg-accent-light rounded-3xl p-10 md:p-14">
          <h3 className="text-xl md:text-2xl font-bold text-dark mb-3">
            Quer fazer parte da nossa equipe?
          </h3>
          <p className="text-muted text-base mb-6 max-w-lg mx-auto">
            Estamos sempre em busca de profissionais talentosos e apaixonados por odontologia.
          </p>
          <a
            href="mailto:rh@clinicasorrir.com.br"
            className="inline-flex items-center gap-2 bg-accent hover:bg-accent-dark text-white font-medium px-7 py-3.5 rounded-full transition-all duration-300 text-sm"
          >
            Envie seu currículo
          </a>
        </div>
      </AnimatedSection>
    </PageLayout>
  );
}
