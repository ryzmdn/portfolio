import { type Metadata } from 'next'

import { Card } from '@/components/Card'
import { Section } from '@/components/Section'
import { SimpleLayout } from '@/components/SimpleLayout'

function SpeakingSection({
  children,
  ...props
}: React.ComponentPropsWithoutRef<typeof Section>) {
  return (
    <Section {...props}>
      <div className="space-y-16">{children}</div>
    </Section>
  )
}

function Appearance({
  title,
  description,
  event,
  cta,
  href,
}: {
  title: string
  description: string
  event: string
  cta: string
  href: string
}) {
  return (
    <Card as="article">
      <Card.Title as="h3" href={href}>
        {title}
      </Card.Title>
      <Card.Eyebrow decorate>{event}</Card.Eyebrow>
      <Card.Description>{description}</Card.Description>
      <Card.Cta>{cta}</Card.Cta>
    </Card>
  )
}

export const metadata: Metadata = {
  title: 'Speaking',
  description:
    'I’ve led tech talks, community workshops, and published research on digital systems and AI.',
}

export default function Speaking() {
  return (
    <SimpleLayout
      title="I’ve led tech talks, community workshops, and published work in software & AI."
      intro="Sharing knowledge through developer communities, campus ambassadorships, and collaborative workshops is one of my favorite ways to help others grow in modern web, cloud, and AI engineering."
    >
      <div className="space-y-20">
        <SpeakingSection title="Community & Talks">
          <Appearance
            href="https://www.linkedin.com/in/ryzmdn"
            title="Building inclusive developer ecosystems & tech talks"
            description="Organizing hands-on workshops, tech talks, and collaborative developer programs across South Jakarta to keep local engineers up to date with emerging technologies."
            event="Google Developers Group, 2026"
            cta="View on LinkedIn"
          />
          <Appearance
            href="https://www.linkedin.com/in/ryzmdn"
            title="Driving Google AI & cloud adoption on campus"
            description="Selected among 81,000+ applicants nationwide to educate students on Google technologies and produce weekly Google AI educational content."
            event="Google Student Ambassador 2026"
            cta="View on LinkedIn"
          />
        </SpeakingSection>
        <SpeakingSection title="Publications & Honors">
          <Appearance
            href="https://www.linkedin.com/in/ryzmdn"
            title="Designing an integrated digital asset e-commerce platform with automated payments"
            description="Published engineering work detailing the architecture of an integrated digital asset marketplace with automated payment and license management for RemeFlow Digital Agency."
            event="Publication · Universitas Pamulang"
            cta="Read details"
          />
          <Appearance
            href="https://www.linkedin.com/in/ryzmdn"
            title="Empowering SMPN 41 school library to improve student literacy"
            description="Community service publication highlighting collaborative initiatives to revitalize library operations and promote student literacy."
            event="Publication · Universitas Pamulang"
            cta="Read details"
          />
          <Appearance
            href="https://www.linkedin.com/in/ryzmdn"
            title="Accelerating youth leadership & sociopreneurship"
            description="Recognized as a Top 300 Sociopreneur while executing collaborative campus and community programs as a Community Associate."
            event="Novo Club by Paragon Corp, 2026"
            cta="View on LinkedIn"
          />
        </SpeakingSection>
      </div>
    </SimpleLayout>
  )
}
