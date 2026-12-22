import Link from '@docusaurus/Link'
import Translate from '@docusaurus/Translate'
import { useBaseUrlUtils } from '@docusaurus/useBaseUrl'
import { type Project, projects } from '@site/data/projects'
import Marquee from '@site/src/components/magicui/marquee'
import { Section } from '../Section'
import React from 'react'

const removeHttp = (url: string) => {
  return url.replace(/(^\w+:|^)\/\//, '')
}

const showProjects = projects.filter(i => i.preview)

const Slider = ({ items }: { items: Project[] }) => {
  const { withBaseUrl } = useBaseUrlUtils()

  return (
    <div className="relative flex min-h-[260px] items-center overflow-hidden">
      <Marquee pauseOnHover gradient className="[--duration:60s]">
        {items.map(item => (
          <div className="mx-2 h-full w-48 md:w-96" key={item.title}>
            <Link className="flex flex-col hover:no-underline" href={withBaseUrl(item.website)} target="_blank" rel="noreferrer">
              <img
                src={withBaseUrl(item.preview ?? '')}
                alt={item.title}
                className="h-[120px] w-full rounded-lg object-cover md:h-[240px]"
                loading="lazy"
              />
              <div className="w-full py-2 text-center">
                <h2 className="m-0 truncate text-xl font-normal">
                  {item.title}
                </h2>
                <p className="m-0 truncate text-primary">
                  {removeHttp(item.website)}
                </p>
              </div>
            </Link>
          </div>
        ))}
      </Marquee>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-1/6 bg-gradient-to-r from-white dark:from-zinc-900"></div>
      <div className="pointer-events-none absolute inset-y-0 right-0 w-1/6 bg-gradient-to-l from-white dark:from-zinc-900"></div>
    </div>
  )
}

export default function ProjectSection() {
  return (
    <Section
      title={<Translate id="homepage.project.title">Exibição de Projetos</Translate>}
      icon="ri:projector-line"
      href="/project"
    >
      <Slider items={showProjects} />
    </Section>
  )
}
