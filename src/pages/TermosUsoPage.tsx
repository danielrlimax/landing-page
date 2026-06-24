import { PageLayout } from '../components/PageLayout';
import { AnimatedSection } from '../components/AnimatedSection';

const sections = [
  {
    title: '1. Aceitação dos termos',
    content: `Ao acessar e utilizar o site da Clínica Sorrir, você concorda com estes Termos de Uso e com nossa Política de Privacidade. Se você não concorda com algum destes termos, recomendamos que não utilize o site.`,
  },
  {
    title: '2. Descrição dos serviços',
    content: `O site da Clínica Sorrir tem caráter informativo e destina-se a apresentar os serviços odontológicos oferecidos pela clínica, facilitar o contato com pacientes e interessados, e fornecer informações sobre saúde bucal.

As informações disponibilizadas no site não substituem uma consulta odontológica. Diagnósticos e planos de tratamento só podem ser realizados presencialmente por profissionais habilitados.`,
  },
  {
    title: '3. Propriedade intelectual',
    content: `Todo o conteúdo do site — incluindo textos, imagens, logotipos, ícones, layout e design — é de propriedade da Clínica Sorrir ou de seus licenciadores e está protegido pelas leis de propriedade intelectual.

É proibida a reprodução, distribuição, modificação ou utilização do conteúdo sem autorização prévia por escrito.`,
  },
  {
    title: '4. Uso adequado',
    content: `Ao utilizar o site, você se compromete a:

• Fornecer informações verdadeiras e atualizadas nos formulários de contato
• Não utilizar o site para fins ilegais ou não autorizados
• Não tentar acessar áreas restritas ou interferir no funcionamento do site
• Não reproduzir ou distribuir o conteúdo sem autorização`,
  },
  {
    title: '5. Agendamentos e consultas',
    content: `Os agendamentos realizados por meio do WhatsApp ou outros canais de contato estão sujeitos à disponibilidade de horários. A confirmação do agendamento será feita pela equipe da clínica.

O não comparecimento sem aviso prévio de 24 horas pode acarretar restrições em futuros agendamentos.`,
  },
  {
    title: '6. Limitação de responsabilidade',
    content: `A Clínica Sorrir não se responsabiliza por:

• Danos decorrentes do uso inadequado das informações do site
• Indisponibilidade temporária do site por motivos técnicos
• Conteúdo de sites de terceiros acessados por meio de links no site
• Decisões tomadas com base nas informações gerais disponibilizadas no site`,
  },
  {
    title: '7. Links para terceiros',
    content: `O site pode conter links para sites de terceiros (como redes sociais e Google Maps). Esses links são fornecidos apenas para conveniência e não implicam em endosso pela Clínica Sorrir. Não nos responsabilizamos pelo conteúdo ou práticas de privacidade desses sites.`,
  },
  {
    title: '8. Alterações nos termos',
    content: `A Clínica Sorrir reserva-se o direito de alterar estes Termos de Uso a qualquer momento, sem aviso prévio. As alterações entram em vigor a partir da publicação nesta página. Recomendamos a revisão periódica destes termos.`,
  },
  {
    title: '9. Legislação aplicável',
    content: `Estes Termos de Uso são regidos pela legislação brasileira. Fica eleito o Foro da Comarca de São Paulo — SP para dirimir quaisquer controvérsias decorrentes destes termos.`,
  },
  {
    title: '10. Contato',
    content: `Para dúvidas sobre estes Termos de Uso, entre em contato:

E-mail: contato@clinicasorrir.com.br
Telefone: (11) 3333-3333
Endereço: Av. Paulista, 1000 — 12º andar, São Paulo — SP`,
  },
];

export function TermosUsoPage() {
  return (
    <PageLayout
      title="Termos de Uso"
      subtitle="Leia atentamente os termos e condições de uso do nosso site."
    >
      <div className="max-w-3xl mx-auto">
        <AnimatedSection>
          <p className="text-sm text-muted mb-10">
            Última atualização: Janeiro de 2025
          </p>
          <div className="space-y-10">
            {sections.map((section) => (
              <div key={section.title}>
                <h2 className="text-lg font-bold text-dark mb-3">{section.title}</h2>
                <p className="text-sm text-muted leading-relaxed whitespace-pre-line">{section.content}</p>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </PageLayout>
  );
}
