import { Card } from '@/components/Card'
import { Section } from '@/components/Section'
import { SimpleLayout } from '@/components/SimpleLayout'

function ToolsSection({
  children,
  ...props
}: React.ComponentPropsWithoutRef<typeof Section>) {
  return (
    <Section {...props}>
      <ul role="list" className="space-y-16">
        {children}
      </ul>
    </Section>
  )
}

function Tool({
  title,
  href,
  children,
}: {
  title: string
  href?: string
  children: React.ReactNode
}) {
  return (
    <Card as="li">
      <Card.Title as="h3" href={href}>
        {title}
      </Card.Title>
      <Card.Description>{children}</Card.Description>
    </Card>
  )
}

export const metadata = {
  title: 'Uses',
  description:
    'Software, cloud tools, and workflows I use to architect, design, and ship products.',
}

export default function Uses() {
  return (
    <SimpleLayout
      title="Software I use, tools I love, and the stack behind my work."
      intro="I’m often asked about the stack and tools I rely on for full-stack engineering, cloud automation, Generative AI workflows, and UI/UX design. Here’s a look at what powers my daily workflow."
    >
      <div className="space-y-20">
        <ToolsSection title="Core Stack & Cloud">
          <Tool title="Next.js, React & TypeScript">
            My go-to foundation for building scalable, type-safe web
            applications with server-side rendering, clean architecture, and
            fast developer iteration.
          </Tool>
          <Tool title="Tailwind CSS">
            Essential for crafting pixel-perfect, responsive, and maintainable
            interfaces without fighting CSS specificity.
          </Tool>
          <Tool title="Cloud & CI/CD Automation">
            Automated deployment pipelines, containerization, and workload
            optimization to keep production systems reliable, fast, and
            cost-efficient.
          </Tool>
        </ToolsSection>
        <ToolsSection title="AI & Development Tools">
          <Tool title="Google Gemini & Generative AI">
            Actively integrated into both my engineering workflow and product
            architectures to build intelligent, user-centered experiences.
          </Tool>
          <Tool title="Spec-Driven Development (Kiro)">
            Structured specification-first workflows that keep complex
            full-stack projects predictable, testable, and aligned with real
            requirements.
          </Tool>
          <Tool title="Quality Assurance & Testing">
            Rigorous automated and manual QA practices to ensure every release
            is stable, secure, and free of regressions.
          </Tool>
        </ToolsSection>
        <ToolsSection title="Design">
          <Tool title="Figma">
            Where every interface starts—from wireframes and interactive
            prototypes to consistent design systems for global clients.
          </Tool>
        </ToolsSection>
        <ToolsSection title="Skills & Certifications">
          <Tool title="Software Development, Data Mining & Computer Networking">
            Core technical foundations backed by Computer Science studies at
            Universitas Pamulang and hands-on IT operations experience.
          </Tool>
          <Tool title="Certified in Gemini, AI, JavaScript & Web Programming">
            Continuous learning across Generative AI, JavaScript, web
            fundamentals, and spec-driven software engineering.
          </Tool>
        </ToolsSection>
      </div>
    </SimpleLayout>
  )
}
