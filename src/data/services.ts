import {
  Stethoscope,
  Sparkles,
  ShieldCheck,
  ScanFace,
  Smile,
  HeartPulse,
  type LucideIcon,
} from 'lucide-react';

export interface ServiceData {
  id: string;
  icon: LucideIcon;
  title: string;
  shortDescription: string;
  longDescription: string;
  benefits: string[];
  image: string;
}

export const services: ServiceData[] = [
  {
    id: 'implantes-dentarios',
    icon: Stethoscope,
    title: 'Implantes Dentários',
    shortDescription: 'Recupere a função e estética com implantes de titânio de última geração e planejamento digital 3D.',
    longDescription: 'Os implantes dentários são a solução mais avançada para substituir dentes perdidos. Utilizamos implantes de titânio de grau médico com planejamento digital 3D para garantir posicionamento preciso e resultados previsíveis. O procedimento é realizado com anestesia local, em ambiente estéril e com todo o conforto que você merece.',
    benefits: [
      'Planejamento digital 3D para máxima precisão',
      'Implantes de titânio de grau médico',
      'Procedimento minimamente invasivo',
      'Resultado estético natural e duradouro',
      'Acompanhamento pós-operatório completo',
    ],
    image: 'https://images.pexels.com/photos/6629415/pexels-photo-6629415.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  },
  {
    id: 'ortodontia-invisivel',
    icon: ScanFace,
    title: 'Ortodontia Invisível',
    shortDescription: 'Alinhadores transparentes que corrigem seu sorriso sem brackets metálicos. Discreto e confortável.',
    longDescription: 'A ortodontia invisível utiliza alinhadores transparentes personalizados que movimentam seus dentes de forma gradual e precisa. Diferente dos aparelhos convencionais, os alinhadores são removíveis, permitindo que você coma e escove os dentes normalmente. São praticamente invisíveis e muito mais confortáveis.',
    benefits: [
      'Alinhadores transparentes e removíveis',
      'Simulação digital do resultado final',
      'Consultas de acompanhamento menos frequentes',
      'Sem restrições alimentares',
      'Higiene bucal facilitada',
    ],
    image: 'https://images.pexels.com/photos/3762402/pexels-photo-3762402.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  },
  {
    id: 'clareamento-dental',
    icon: Sparkles,
    title: 'Clareamento Dental',
    shortDescription: 'Clareamento profissional com tecnologia LED que devolve a luminosidade natural dos seus dentes.',
    longDescription: 'Nosso clareamento dental profissional utiliza gel clareador de alta concentração ativado por luz LED de última geração. O procedimento é seguro, indolor e oferece resultados visíveis já na primeira sessão. Realizamos avaliação prévia para garantir que o tratamento seja adequado para você.',
    benefits: [
      'Resultados visíveis na primeira sessão',
      'Tecnologia LED de última geração',
      'Procedimento seguro e indolor',
      'Até 8 tons mais claro',
      'Moldeira personalizada para manutenção',
    ],
    image: 'https://images.pexels.com/photos/3762453/pexels-photo-3762453.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  },
  {
    id: 'lentes-de-contato',
    icon: Smile,
    title: 'Lentes de Contato Dental',
    shortDescription: 'Laminados ultrafinos de porcelana que transformam seu sorriso de forma minimamente invasiva.',
    longDescription: 'As lentes de contato dental são laminados ultrafinos de porcelana (0,3mm a 0,5mm) colados sobre a superfície dos dentes. São ideais para corrigir cor, forma, tamanho e pequenos desalinhamentos. O procedimento preserva a estrutura dental e oferece um resultado extremamente natural e duradouro.',
    benefits: [
      'Laminados ultrafinos de 0,3mm a 0,5mm',
      'Preservação máxima da estrutura dental',
      'Resultado natural e harmonioso',
      'Durabilidade de 10 a 15 anos',
      'Design digital do sorriso (DSD)',
    ],
    image: 'https://images.pexels.com/photos/3762400/pexels-photo-3762400.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  },
  {
    id: 'endodontia',
    icon: HeartPulse,
    title: 'Endodontia',
    shortDescription: 'Tratamento de canal com microscopia e instrumentação rotatória. Mais rápido, preciso e confortável.',
    longDescription: 'O tratamento endodôntico (canal) é realizado com microscopia operatória e instrumentação rotatória de última geração. Essas tecnologias permitem maior precisão, menor tempo de procedimento e muito mais conforto para o paciente. Na maioria dos casos, o tratamento é concluído em sessão única.',
    benefits: [
      'Microscopia operatória para máxima precisão',
      'Instrumentação rotatória automatizada',
      'Sessão única na maioria dos casos',
      'Anestesia eficiente e indolor',
      'Taxa de sucesso superior a 95%',
    ],
    image: 'https://images.pexels.com/photos/5355858/pexels-photo-5355858.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  },
  {
    id: 'prevencao',
    icon: ShieldCheck,
    title: 'Prevenção e Limpeza',
    shortDescription: 'Limpeza profissional, avaliação completa e acompanhamento contínuo para manter sua saúde bucal.',
    longDescription: 'A prevenção é o pilar da nossa filosofia. Oferecemos limpeza profissional com ultrassom, profilaxia com jato de bicarbonato, avaliação periodontal completa e orientação personalizada de higiene. Recomendamos consultas preventivas a cada 6 meses para manter sua saúde bucal sempre em dia.',
    benefits: [
      'Limpeza com ultrassom de última geração',
      'Profilaxia com jato de bicarbonato',
      'Avaliação periodontal completa',
      'Orientação personalizada de higiene',
      'Programa de acompanhamento semestral',
    ],
    image: 'https://images.pexels.com/photos/6627476/pexels-photo-6627476.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  },
];
