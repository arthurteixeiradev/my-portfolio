import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import { Button } from '@/components/ui/button'
import { projectsList } from '@/data/projectsList'
import { cn } from '@/lib/utils'
import { ArrowUpRight } from 'lucide-react'
import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { NextProject } from './components/NextProject'
import { ProjectFacts } from './components/ProjectFacts'

type Props = {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return projectsList.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = projectsList.find(item => item.slug === slug)

  if (!project) return {}

  return {
    title: `${project.name} | Arthur Teixeira`,
    description: project.summary ?? project.description,
  }
}

const enter =
  'animate-in fade-in slide-in-from-bottom-2 duration-500 fill-mode-backwards [animation-timing-function:cubic-bezier(0.23,1,0.32,1)] motion-reduce:animate-none'

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const index = projectsList.findIndex(item => item.slug === slug)

  if (index === -1) notFound()

  const project = projectsList[index]
  const next = projectsList[(index + 1) % projectsList.length]
  const overview = project.overview ?? [project.description]

  return (
    <main>
      <article className='flex flex-col gap-12 sm:gap-16 mx-auto mt-16 sm:mt-40 max-w-5xl'>
        <header className={cn('space-y-6', enter)}>
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link
                    href='/projects'
                    className='-my-2 inline-block py-2'
                  >
                    Projects
                  </Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{project.name}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <h1 className='text-[32px] sm:text-6xl text-gradient font-semibold tracking-tight'>
            {project.name}
          </h1>

          {project.summary && (
            <p className='max-w-2xl text-sm sm:text-lg text-muted-foreground'>
              {project.summary}
            </p>
          )}

          <Button
            asChild
            size='lg'
            className='rounded-full active:scale-[0.97]'
          >
            <Link
              href={project.link}
              target='_blank'
              rel='noopener noreferrer'
            >
              Open project
              <ArrowUpRight aria-hidden />
            </Link>
          </Button>
        </header>

        <div
          className={cn(
            'relative aspect-video overflow-hidden rounded-xl border border-muted-foreground/15 delay-100',
            enter,
          )}
        >
          <Image
            src={project.image}
            alt={project.name}
            fill
            priority
            sizes='(min-width: 1024px) 1024px, 100vw'
            className='object-cover'
          />
        </div>

        <div className='grid gap-10 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16'>
          <ProjectFacts project={project} />

          <div className='max-w-2xl space-y-12'>
            <section
              aria-labelledby='overview'
              className='space-y-4'
            >
              <h2
                id='overview'
                className='text-lg sm:text-2xl font-semibold tracking-tight'
              >
                Overview
              </h2>
              {overview.map(paragraph => (
                <p
                  key={paragraph}
                  className='text-sm sm:text-base leading-relaxed text-muted-foreground'
                >
                  {paragraph}
                </p>
              ))}
            </section>

            {project.highlights && (
              <section
                aria-labelledby='highlights'
                className='space-y-4'
              >
                <h2
                  id='highlights'
                  className='text-lg sm:text-2xl font-semibold tracking-tight'
                >
                  Highlights
                </h2>
                <ul className='divide-y divide-muted-foreground/15 border-t border-muted-foreground/15'>
                  {project.highlights.map(({ title, text }) => (
                    <li
                      key={title}
                      className='space-y-1.5 py-5'
                    >
                      <h3 className='text-sm sm:text-base font-medium text-foreground'>
                        {title}
                      </h3>
                      <p className='text-sm sm:text-base leading-relaxed text-muted-foreground'>
                        {text}
                      </p>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>

        <NextProject project={next} />
      </article>
    </main>
  )
}
