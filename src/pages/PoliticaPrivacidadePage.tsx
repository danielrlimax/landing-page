import { PageLayout } from '../components/PageLayout';
import { AnimatedSection } from '../components/AnimatedSection';

const sections = [
  {
    title: '1. Informações que coletamos',
    content: `Coletamos informações pessoais que você nos fornece voluntariamente ao entrar em contato conosco, agendar consultas ou preencher formulários em nosso site. Essas informações podem incluir:

• Nome completo
• Número de telefone
• Endereço de e-mail
• Dados de saúde e histórico médico/odontológico (quando necessário para o tratamento)

Também podemos coletar automaticamente informações técnicas, como endereço IP, tipo de navegador e páginas acessadas, por meio de cookies e tecnologias similares.`,
  },
  {
    title: '2. Como usamos suas informações',
    content: `Utilizamos suas informações pessoais para:

• Agendar e gerenciar suas consultas
• Prestar serviços odontológicos
• Entrar em contato sobre agendamentos e tratamentos
• Enviar comunicações relevantes sobre a clínica (com seu consentimento)
• Melhorar nossos serviços e experiência do paciente
• Cumprir obrigações legais e regulatórias`,
  },
  {
    title: '3. Compartilhamento de dados',
    content: `Não vendemos, alugamos ou compartilhamos suas informações pessoais com terceiros para fins comerciais. Seus dados podem ser compartilhados apenas:

• Com profissionais de saúde envolvidos no seu tratamento
• Com laboratórios de prótese para execução de trabalhos técnicos
• Quando exigido por lei ou determinação judicial
• Com prestadores de serviços que nos auxiliam na operação (sempre com contratos de confidencialidade)`,
  },
  {
    title: '4. Segurança dos dados',
    content: `Adotamos medidas técnicas e organizacionais adequadas para proteger suas informações pessoais contra acesso não autorizado, perda, alteração ou destruição. Nossos sistemas são protegidos por criptografia e controles de acesso rigorosos.

Os dados de saúde são armazenados em conformidade com as normas do Conselho Federal de Odontologia (CFO) e a Lei Geral de Proteção de Dados (LGPD).`,
  },
  {
    title: '5. Seus direitos',
    content: `De acordo com a LGPD, você tem o direito de:

• Acessar seus dados pessoais
• Corrigir dados incompletos, inexatos ou desatualizados
• Solicitar a anonimização, bloqueio ou eliminação de dados desnecessários
• Solicitar a portabilidade dos dados
• Revogar o consentimento a qualquer momento

Para exercer qualquer desses direitos, entre em contato pelo e-mail: privacidade@clinicasorrir.com.br`,
  },
  {
    title: '6. Retenção de dados',
    content: `Seus dados pessoais serão armazenados pelo tempo necessário para cumprir as finalidades para as quais foram coletados, incluindo obrigações legais. Dados de prontuário odontológico são mantidos por no mínimo 20 anos, conforme legislação vigente.`,
  },
  {
    title: '7. Alterações nesta política',
    content: `Podemos atualizar esta Política de Privacidade periodicamente. Quaisquer alterações serão publicadas nesta página com a data da última atualização. Recomendamos que você revise esta página regularmente.`,
  },
  {
    title: '8. Contato',
    content: `Para dúvidas sobre esta Política de Privacidade ou sobre o tratamento de seus dados pessoais, entre em contato:

E-mail: privacidade@clinicasorrir.com.br
Telefone: (11) 3333-3333
Endereço: Av. Paulista, 1000 — 12º andar, São Paulo — SP`,
  },
];

export function PoliticaPrivacidadePage() {
  return (
    <PageLayout
      title="Política de Privacidade"
      subtitle="Saiba como coletamos, utilizamos e protegemos suas informações pessoais."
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
