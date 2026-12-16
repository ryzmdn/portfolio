import { type Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import clsx from 'clsx'

import { Container } from '@/components/Container'
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  XIcon,
} from '@/components/SocialIcons'
import portraitImage from '@/images/portrait.jpg'

function SocialLink({
  className,
  href,
  children,
  icon: Icon,
}: {
  className?: string
  href: string
  icon: React.ComponentType<{ className?: string }>
  children: React.ReactNode
}) {
  return (
    <li className={clsx(className, 'flex')}>
      <Link
        href={href}
        className="group flex text-sm font-medium text-foreground transition hover:text-primary"
      >
        <Icon className="h-6 w-6 flex-none fill-muted-foreground transition group-hover:fill-primary" />
        <span className="ml-4">{children}</span>
      </Link>
    </li>
  )
}

function MailIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fillRule="evenodd"
        d="M6 5a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3H6Zm.245 2.187a.75.75 0 0 0-.99 1.126l6.25 5.5a.75.75 0 0 0 .99 0l6.25-5.5a.75.75 0 0 0-.99-1.126L12 12.251 6.245 7.187Z"
      />
    </svg>
  )
}

export const metadata: Metadata = {
  title: 'About',
  description:
    'I’m Rizky Ramadhan. I’m a Full-Stack & Cloud Architect based in Jakarta, bridging software engineering with Generative AI.',
}

export default function About() {
  return (
    <Container className="mt-16 sm:mt-32">
      <div className="grid grid-cols-1 gap-y-16 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-y-12">
        <div className="lg:pl-20">
          <div className="relative size-96 max-w-xs px-2.5 lg:max-w-none">
            <Image
              src="https://res.cloudinary.com/dhaonb1vn/image/upload/v1797389217/me_2_ysjief.jpg"
              alt="Me standing in front of the Singapore Flyer, wearing a black jacket and a black cap, with my hands in my pockets."
              fill
              sizes="(min-width: 1024px) 32rem, 20rem"
              className="aspect-square rotate-3 rounded-2xl bg-muted object-cover"
            />
          </div>
        </div>
        <div className="lg:order-first lg:row-span-2">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            I’m Rizky Ramadhan. I live in Greater Jakarta, where I architect
            intelligent systems.
          </h1>
          <div className="mt-6 space-y-7 text-base text-muted-foreground">
            <p>
              I’m a Full-Stack Engineer, Cloud Architect, and AI Alchemist. I
              don’t just write code—I craft scalable, bulletproof system
              architectures from the ground up. My core strength lies at the
              intersection of Web and Mobile Development, clean UI/UX,
              DevOps/Cloud Automation, and robust Quality Assurance, all wrapped
              in a modern tech stack.
            </p>
            <p>
              To me, AI is no longer the future—it is today’s baseline. I
              actively infuse Generative AI and Personal Intelligence into every
              product layer, creating user experiences that are not only
              personal, but genuinely intelligent. From designing smooth CI/CD
              pipelines and optimizing cloud workloads to ensuring bug-free
              releases through rigorous QA, I build high-performance products
              ready to scale to millions of users.
            </p>
            <p>
              Currently pursuing my Bachelor of Engineering in Computer Science
              at Universitas Pamulang, I also serve as an Information Technology
              Specialist at LPM and a Laboratory Assistant, alongside freelance
              engineering and design work for global clients on Contra, Upwork,
              Envato, and Freelancer.com.
            </p>
            <p>
              In 2026, I was selected among 81,000+ applicants nationwide as a
              Google Student Ambassador, and I continue to build tech
              communities as a Community Associate at Google Developers Group
              and Founder &amp; Project Manager at Matcha Labs. Always up for
              ambitious collaborations, tech talks, and building products that
              are smarter and future-proof.
            </p>
          </div>
        </div>
        <div className="lg:pl-20">
          <ul role="list">
            <SocialLink href="#" icon={XIcon}>
              Follow on X
            </SocialLink>
            <SocialLink href="#" icon={InstagramIcon} className="mt-4">
              Follow on Instagram
            </SocialLink>
            <SocialLink href="#" icon={GitHubIcon} className="mt-4">
              Follow on GitHub
            </SocialLink>
            <SocialLink
              href="https://www.linkedin.com/in/ryzmdn"
              icon={LinkedInIcon}
              className="mt-4"
            >
              Follow on LinkedIn
            </SocialLink>
            <SocialLink
              href="mailto:ryzmdn@gmail.com"
              icon={MailIcon}
              className="mt-8 border-t border-border pt-8"
            >
              ryzmdn@gmail.com
            </SocialLink>
          </ul>
        </div>
      </div>
    </Container>
  )
}
