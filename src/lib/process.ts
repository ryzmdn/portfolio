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
      'Get clear on who it’s for, what’s in the way, and what success should feel like.',
  },
  {
    number: '02',
    title: 'Design',
    description:
      'Shape the experience and the tech plan before the build gets real.',
  },
  {
    number: '03',
    title: 'Deliver',
    description:
      'Ship in focused steps, with quality baked in from the first commit.',
  },
  {
    number: '04',
    title: 'Evolve',
    description:
      'Learn from real feedback and keep making the product better.',
  },
]
