export interface ProcessStep {
  number: string
  title: string
  description: string
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    description:
      'Understand the audience, constraints, and what a useful outcome looks like.',
  },
  {
    number: '02',
    title: 'Design',
    description:
      'Map the experience and technical shape before committing to implementation details.',
  },
  {
    number: '03',
    title: 'Deliver',
    description:
      'Build in clear, reviewable steps and keep quality visible throughout the work.',
  },
  {
    number: '04',
    title: 'Evolve',
    description:
      'Use feedback and changing needs to guide the next improvements.',
  },
]
