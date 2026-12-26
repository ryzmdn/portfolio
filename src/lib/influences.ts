export interface InfluenceItem {
  name: string
  subtitle: string
  note: string
  image: string
  alt: string
}

export const INFLUENTIAL_PEOPLE: InfluenceItem[] = [
  {
    name: 'Bill Gates',
    subtitle: 'Chair, Gates Foundation & Co-founder, Microsoft',
    note: 'Long-term systems thinking and building software platforms with broad societal reach.',
    image:
      'https://res.cloudinary.com/dhaonb1vn/image/upload/v1798310402/bill_kag4tj.webp',
    alt: 'Portrait illustration of Bill Gates',
  },
  {
    name: 'Guillermo Rauch',
    subtitle: 'CEO, Vercel & Creator of Next.js',
    note: 'Developer experience, fast feedback loops, and making web performance the default.',
    image:
      'https://res.cloudinary.com/dhaonb1vn/image/upload/v1798310402/guillermo_iiqxri.webp',
    alt: 'Portrait illustration of Guillermo Rauch',
  },
  {
    name: 'Andrej Karpathy',
    subtitle: 'AI Researcher & Educator',
    note: 'Treating neural networks and LLMs as practical, composable software engineering layers.',
    image:
      'https://res.cloudinary.com/dhaonb1vn/image/upload/v1798310403/andrej_c2nzqw.webp',
    alt: 'Portrait illustration of Andrej Karpathy',
  },
]

export const INFLUENTIAL_BOOKS: InfluenceItem[] = [
  {
    name: 'Designing Data-Intensive Applications',
    subtitle: 'Martin Kleppmann',
    note: 'Reasoning about reliability, scalability, and maintainability in distributed systems.',
    image:
      'https://res.cloudinary.com/dhaonb1vn/image/upload/v1798310515/daily_tgbzlp.webp',
    alt: 'Cover illustration for Designing Data-Intensive Applications',
  },
  {
    name: 'The Design of Everyday Things',
    subtitle: 'Don Norman',
    note: 'Human-centered design, clear affordances, and removing friction from interfaces.',
    image:
      'https://res.cloudinary.com/dhaonb1vn/image/upload/v1798310401/design_ip7rhw.webp',
    alt: 'Cover illustration for The Design of Everyday Things',
  },
  {
    name: 'Clean Architecture',
    subtitle: 'Robert C. Martin',
    note: 'Keeping application boundaries modular so systems stay adaptable as they grow.',
    image:
      'https://res.cloudinary.com/dhaonb1vn/image/upload/v1798310401/architectur_dema3i.webp',
    alt: 'Cover illustration for Clean Architecture',
  },
]

export const INFLUENTIAL_PODCASTS: InfluenceItem[] = [
  {
    name: 'Syntax.fm',
    subtitle: 'Wes Bos & Scott Tolinski',
    note: 'Practical full-stack web craft, modern CSS patterns, and frontend tooling.',
    image:
      'https://res.cloudinary.com/dhaonb1vn/image/upload/v1798310402/syntax_mgz2tc.webp',
    alt: 'Cover artwork for Syntax.fm podcast',
  },
  {
    name: 'Latent Space',
    subtitle: 'swyx & Alessio Fanelli',
    note: 'Applied AI engineering, LLM systems, and production agentic workflows.',
    image:
      'https://res.cloudinary.com/dhaonb1vn/image/upload/v1798310402/latent_dlcapx.webp',
    alt: 'Cover artwork for Latent Space podcast',
  },
  {
    name: 'Software Engineering Daily',
    subtitle: 'Engineering & Architecture Interviews',
    note: 'Deep architectural breakdowns of cloud infrastructure, DevOps, and real-world scale.',
    image:
      'https://res.cloudinary.com/dhaonb1vn/image/upload/v1798310402/daily_r7a3ot.webp',
    alt: 'Cover artwork for Software Engineering Daily podcast',
  },
]
