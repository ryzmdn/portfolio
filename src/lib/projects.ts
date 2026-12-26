import glob from 'fast-glob'
import { type StaticImageData } from 'next/image'

export interface ProjectMetric {
  value: string
  label: string
}

export interface ProjectExternalLink {
  href: string
  label: string
}

export interface ProjectImageAsset {
  src: StaticImageData | string
  alt: string
}

export interface ProjectMeta {
  number: string
  order: number
  slug: string
  name: string
  category: string
  summary: string
  challenge: string
  approach: string
  impact: string
  role: string
  tags: string[]
  featured?: boolean
  heroImage?: ProjectImageAsset
  gallery?: ProjectImageAsset[]
  metrics: ProjectMetric[]
  externalLinks: ProjectExternalLink[]
  ctaLabel: string
}

export type ProjectWithSlug = ProjectMeta

const PROJECT_REGISTRY: ProjectMeta[] = [
  {
    number: '01',
    order: 1,
    slug: 'matcha-labs',
    name: 'Matcha Labs',
    category: 'Product engineering · Independent practice',
    summary:
      'Independent engineering studio turning early-stage ideas into production-ready web platforms and reusable developer templates.',
    challenge:
      'Early-stage ideas often need to move quickly from a rough concept to a coherent product without losing sight of maintainability.',
    approach:
      'I shape the product scope, establish a clear technical foundation, and build reusable patterns that support both experimentation and future growth.',
    impact:
      'Creates a repeatable path from concept to working software, while giving each project a foundation that can evolve beyond its first release.',
    role: 'Founder · Project manager · Full-stack engineer',
    tags: [
      'Product strategy',
      'Full-stack development',
      'Cloud architecture',
      'AI integration',
    ],
    featured: true,
    metrics: [
      { value: 'End-to-End', label: 'Architecture to deployment' },
      { value: 'Modular', label: 'Reusable starter foundations' },
    ],
    externalLinks: [{ href: 'https://ryzmdn.net', label: 'Visit website' }],
    ctaLabel: 'Visit Matcha Labs',
  },
  {
    number: '02',
    order: 2,
    slug: 'remeflow-digital-agency',
    name: 'RemeFlow Digital Agency',
    category: 'Commerce · Digital products',
    summary:
      'Integrated digital asset storefront connecting checkout webhooks, automated license provisioning, and secure file delivery.',
    challenge:
      'Digital goods need a purchase journey that feels straightforward for customers and dependable for the people managing the catalog.',
    approach:
      'I connected the storefront experience with payment processing, automated asset delivery, and license management as one end-to-end workflow.',
    impact:
      'Reduces manual work after checkout and gives customers a clearer path from purchase to accessing their licensed files.',
    role: 'Product design · Full-stack development · Automation',
    tags: [
      'E-commerce',
      'Payment workflows',
      'License management',
      'Automation',
    ],
    featured: true,
    metrics: [
      { value: 'Automated', label: 'Post-checkout fulfillment' },
      { value: 'Unified', label: 'Payments & licensing flow' },
    ],
    externalLinks: [{ href: 'https://ryzmdn.net', label: 'Visit storefront' }],
    ctaLabel: 'Explore the project',
  },
  {
    number: '03',
    order: 3,
    slug: 'unpam-lpm-quality-system',
    name: 'UNPAM LPM Quality System',
    category: 'Education · Internal systems',
    summary:
      'Internal quality assurance and academic evaluation platform supporting university accreditation workflows and data governance.',
    challenge:
      'Quality assurance teams need academic evidence and evaluation information to be organized and accessible across institutional processes.',
    approach:
      'I support the information system and academic evaluation data workflows, with attention to reliable administration and practical day-to-day use.',
    impact:
      'Helps bring quality assurance information into a more organized digital workflow and supports preparation for academic evaluation and accreditation.',
    role: 'IT specialist · System administration · Data support',
    tags: [
      'Information systems',
      'Academic data',
      'Quality assurance',
      'Web administration',
    ],
    featured: true,
    metrics: [
      { value: 'Institutional', label: 'LPM quality workflows' },
      { value: 'Structured', label: 'Academic evaluation records' },
    ],
    externalLinks: [{ href: 'https://ryzmdn.net', label: 'Project overview' }],
    ctaLabel: 'Project overview',
  },
  {
    number: '04',
    order: 4,
    slug: 'global-ui-templates',
    name: 'Global UI Templates & Systems',
    category: 'Design systems · Client work',
    summary:
      'Responsive interface templates, prototypes, and application experiences created for international clients and marketplaces.',
    challenge:
      'A polished interface must remain consistent across screens and devices while still fitting the goals and identity of each client.',
    approach:
      'I translate requirements into clear page structures, reusable visual patterns, and responsive implementations, iterating from wireframes through delivery.',
    impact:
      'Gives clients a coherent interface foundation they can present, adapt, and extend across their digital products.',
    role: 'UI/UX design · Prototyping · Front-end development',
    tags: ['Responsive UI', 'Design systems', 'Prototyping', 'Accessibility'],
    featured: false,
    metrics: [
      { value: 'Multi-Device', label: 'Responsive design coverage' },
      { value: 'Global', label: 'International client delivery' },
    ],
    externalLinks: [{ href: 'https://ryzmdn.net', label: 'View showcase' }],
    ctaLabel: 'View selected work',
  },
  {
    number: '05',
    order: 5,
    slug: 'smpn-41-library',
    name: 'SMPN 41 Library Empowerment',
    category: 'Community · Literacy',
    summary:
      'A community initiative focused on making the SMPN 41 school library more welcoming, organized, and useful to students.',
    challenge:
      'A school library can have a stronger role in learning when its resources and day-to-day experience are easier for students to navigate.',
    approach:
      'I contributed to improving library organization and exploring practical digital support around the library’s literacy activities.',
    impact:
      'Supports a more accessible library experience and encourages students to engage with reading and learning resources.',
    role: 'Community initiative · Digital support',
    tags: ['Literacy', 'Information organization', 'Community collaboration'],
    featured: false,
    metrics: [
      { value: 'School-Wide', label: 'Student literacy access' },
      { value: 'Community', label: 'Collaborative execution' },
    ],
    externalLinks: [{ href: 'https://ryzmdn.net', label: 'Read initiative' }],
    ctaLabel: 'Learn about the initiative',
  },
]

async function importProjectFromMdx(
  projectFilename: string,
): Promise<ProjectWithSlug> {
  const { project } = (await import(
    `../app/projects/${projectFilename}`
  )) as {
    default: React.ComponentType
    project: Omit<ProjectMeta, 'slug'> & { slug?: string }
  }

  const slug =
    project.slug ?? projectFilename.replace(/(\/page)?\.mdx$/, '')

  return {
    ...project,
    slug,
  }
}

export async function getAllProjects(): Promise<ProjectWithSlug[]> {
  const projectFilenames = await glob('*/page.mdx', {
    cwd: './src/app/projects',
  })

  if (projectFilenames.length === 0) {
    return [...PROJECT_REGISTRY].sort((a, b) => a.order - b.order)
  }

  const mdxProjects = await Promise.all(
    projectFilenames.map(importProjectFromMdx),
  )

  return mdxProjects.sort((a, b) => a.order - b.order)
}

export async function getFeaturedProjects(
  limit = 3,
): Promise<ProjectWithSlug[]> {
  const projects = await getAllProjects()
  const featured = projects.filter((project) => project.featured)
  const pool = featured.length > 0 ? featured : projects

  return pool.slice(0, limit)
}

export async function getProjectBySlug(
  slug: string,
): Promise<ProjectWithSlug | undefined> {
  const projects = await getAllProjects()

  return projects.find((project) => project.slug === slug)
}
