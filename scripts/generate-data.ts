import { mkdirSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import type { Professional } from '../types/professional'

const FIRST_NAMES = [
  'Ana',
  'Bruno',
  'Carla',
  'Diego',
  'Elena',
  'Felipe',
  'Gabriela',
  'Henrique',
  'Isabela',
  'João',
  'Karina',
  'Lucas',
  'Mariana',
  'Nicolas',
  'Olivia',
  'Pedro',
  'Rafaela',
  'Samuel',
  'Tatiana',
  'Vitor',
  'Amanda',
  'Bernardo',
  'Camila',
  'Daniel',
  'Eduarda',
  'Fernando',
  'Helena',
  'Igor',
  'Julia',
  'Kevin',
  'Larissa',
  'Marcos',
  'Natalia',
  'Otavio',
  'Paula',
  'Renata',
  'Sergio',
  'Thais',
  'Ulisses',
  'Vanessa',
]

const LAST_NAMES = [
  'Silva',
  'Santos',
  'Oliveira',
  'Souza',
  'Lima',
  'Costa',
  'Ferreira',
  'Almeida',
  'Pereira',
  'Rodrigues',
  'Carvalho',
  'Gomes',
  'Martins',
  'Ribeiro',
  'Araujo',
  'Melo',
  'Barbosa',
  'Rocha',
  'Dias',
  'Nascimento',
  'Cavalcanti',
  'Moura',
  'Freitas',
]

const PROFESSIONS = [
  {
    title: 'Designer UX/UI',
    basePrice: 120,
    services: ['Wireframes', 'Protótipos', 'Design system', 'Pesquisa com usuários'],
  },
  {
    title: 'Desenvolvedor Front-end',
    basePrice: 150,
    services: ['Vue/Nuxt', 'React', 'Landing pages', 'Manutenção de sites'],
  },
  { title: 'Fotógrafo', basePrice: 200, services: ['Ensaios', 'Eventos', 'Produtos', 'Edição'] },
  {
    title: 'Personal Trainer',
    basePrice: 90,
    services: ['Musculação', 'Funcional', 'Corrida', 'Avaliação física'],
  },
  {
    title: 'Eletricista',
    basePrice: 80,
    services: ['Instalações', 'Manutenção', 'Quadros elétricos', 'Iluminação'],
  },
  {
    title: 'Encanador',
    basePrice: 75,
    services: ['Vazamentos', 'Instalação', 'Desentupimento', 'Reformas'],
  },
  {
    title: 'Professor de Inglês',
    basePrice: 70,
    services: ['Conversação', 'Business English', 'Preparatório', 'Aulas online'],
  },
  {
    title: 'Nutricionista',
    basePrice: 130,
    services: ['Consulta', 'Plano alimentar', 'Esportiva', 'Emagrecimento'],
  },
  {
    title: 'Cabeleireiro(a)',
    basePrice: 60,
    services: ['Corte', 'Coloração', 'Escova', 'Tratamentos'],
  },
  {
    title: 'Massagista',
    basePrice: 100,
    services: ['Relaxante', 'Desportiva', 'Drenagem', 'Reflexologia'],
  },
  {
    title: 'Marceneiro',
    basePrice: 110,
    services: ['Móveis sob medida', 'Armários', 'Reparos', 'Instalação'],
  },
  { title: 'Pintor', basePrice: 65, services: ['Paredes', 'Textura', 'Fachadas', 'Grafiato'] },
  {
    title: 'Jardineiro',
    basePrice: 55,
    services: ['Poda', 'Paisagismo', 'Irrigação', 'Manutenção'],
  },
  {
    title: 'Diarista',
    basePrice: 45,
    services: ['Limpeza geral', 'Pós-obra', 'Organização', 'Passadoria'],
  },
  {
    title: 'Consultor de Marketing',
    basePrice: 140,
    services: ['Redes sociais', 'Tráfego pago', 'Branding', 'Estratégia'],
  },
]

const NEIGHBORHOODS = [
  'Centro',
  'Trindade',
  'Ingleses',
  'Campeche',
  'Lagoa da Conceição',
  'Agronômica',
  'Coqueiros',
  'Estreito',
  'Córrego Grande',
  'Santo Antônio',
  'Barra da Lagoa',
  'Jurerê',
  'Canasvieiras',
  'Ribeirão da Ilha',
  'Palhoça',
]

const DESCRIPTIONS = [
  'Profissional com ampla experiência atendendo clientes em Florianópolis e região. Comprometido com qualidade, pontualidade e comunicação clara em todas as etapas do serviço.',
  'Especialista dedicado a entregar resultados que superam expectativas. Trabalho de forma organizada, com foco em detalhes e satisfação do cliente.',
  'Atuo há anos no mercado local com excelentes avaliações. Ofereço atendimento personalizado e orçamento transparente, sem surpresas.',
  'Apaixonado pelo que faço, combino técnica e criatividade para resolver problemas do dia a dia. Disponível para projetos pontuais ou contratos recorrentes.',
  'Referência na área com portfólio diversificado. Priorizo segurança, limpeza do ambiente de trabalho e cumprimento de prazos acordados.',
]

function seededRandom(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807 + 0) % 2147483647
    return (s - 1) / 2147483646
  }
}

function pick<T>(arr: T[], rand: () => number): T {
  return arr[Math.floor(rand() * arr.length)]!
}

function generateProfessional(index: number): Professional {
  const rand = seededRandom(index * 7919 + 42)
  const firstName = pick(FIRST_NAMES, rand)
  const lastName = pick(LAST_NAMES, rand)
  const profession = pick(PROFESSIONS, rand)
  const neighborhood = pick(NEIGHBORHOODS, rand)
  const priceVariance = Math.floor(rand() * 80) - 20
  const price = Math.max(35, profession.basePrice + priceVariance)
  const rating = Math.round((3.5 + rand() * 1.5) * 10) / 10
  const reviewCount = Math.floor(rand() * 180) + 5
  const distanceKm = Math.round((rand() * 25 + 0.5) * 10) / 10
  const id = `prof-${String(index + 1).padStart(4, '0')}`
  const photoSeed = index + 100

  return {
    id,
    name: `${firstName} ${lastName}`,
    profession: profession.title,
    description: pick(DESCRIPTIONS, rand),
    price,
    rating: Math.min(5, rating),
    reviewCount,
    distanceKm,
    city: 'Florianópolis',
    neighborhood,
    photoUrl: `https://picsum.photos/seed/${photoSeed}/400/400`,
    gallery: Array.from(
      { length: 4 },
      (_, i) => `https://picsum.photos/seed/${photoSeed + i + 1}/600/400`,
    ),
    services: profession.services,
    available: rand() > 0.15,
  }
}

const COUNT = 520
const professionals: Professional[] = Array.from({ length: COUNT }, (_, i) =>
  generateProfessional(i),
)

const outputPath = resolve(process.cwd(), 'data/professionals.json')
mkdirSync(resolve(process.cwd(), 'data'), { recursive: true })
writeFileSync(outputPath, JSON.stringify(professionals, null, 0), 'utf-8')
console.log(`Generated ${COUNT} professionals at ${outputPath}`)
