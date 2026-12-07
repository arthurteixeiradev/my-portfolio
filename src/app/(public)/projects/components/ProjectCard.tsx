import { TechBadge } from '@/components/TechBadge'
import { AspectRatio } from '@/components/ui/aspect-ratio'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import { ProjectsListType } from '@/types/ProjectsListType'
import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

type Props = {
  project: ProjectsListType
}

export const ProjectCard = ({ project }: Props) => {
  const detailsHref = `/projects/${project.slug}`

  return (
    <div className='min-h-72 lg:p-3 lg:border lg:border-transparent lg:hover:border-muted-foreground/15 lg:hover:bg-muted-foreground/5 lg:hover:rounded-xl lg:transition-all lg:duration-150'>
      <div className='flex flex-col lg:flex-row items-center h-full gap-4 lg:gap-12'>
        <div className='lg:max-w-lg w-full'>
          <Link
            href={detailsHref}
            aria-hidden
            tabIndex={-1}
            className='group block'
          >
            <AspectRatio
              ratio={16 / 9}
              className='overflow-hidden rounded-md shadow-md'
            >
              <Image
                src={project.image}
                alt=''
                fill
                sizes='(min-width: 1024px) 512px, 100vw'
                className='w-full h-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.02] motion-reduce:transition-none'
              />
            </AspectRatio>
          </Link>
        </div>

        <div className='flex-1 flex flex-col gap-4'>
          <div className='space-y-3 md:space-y-4'>
            <div className='flex flex-wrap items-center justify-between gap-x-4 gap-y-2'>
              <h3 className='text-lg md:text-2xl font-semibold text-foreground'>
                <Link
                  href={detailsHref}
                  className='rounded-sm outline-none transition-colors duration-200 hover:text-teal-700 focus-visible:ring-[3px] focus-visible:ring-ring/50'
                >
                  {project.name}
                </Link>
              </h3>
              <Link
                href={detailsHref}
                className='group -my-2 flex shrink-0 items-center gap-2 rounded-sm py-2 text-sm font-medium text-foreground outline-none transition-colors duration-200 hover:text-teal-700 focus-visible:ring-[3px] focus-visible:ring-ring/50'
              >
                Read the case study
                <span className='sr-only'>of {project.name}</span>
                <ArrowRight
                  aria-hidden
                  size={16}
                  className='transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-1 motion-reduce:transition-none'
                />
              </Link>
            </div>
            <div className='text-muted-foreground text-sm md:text-base flex items-center gap-1'>
              Made at{' '}
              <Link
                href={project.madeAtLink}
                target='_blank'
                rel='noopener noreferrer'
                aria-label={project.madeAt}
                className='text-foreground hover:text-teal-700 transition-all duration-300'
              >
                <Tooltip>
                  <TooltipTrigger asChild>
                    <p>{project.madeAt}</p>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Open {project.madeAt} website</p>
                  </TooltipContent>
                </Tooltip>
              </Link>
            </div>

            <p className='text-muted-foreground text-sm md:text-base'>
              {project.description}
            </p>
          </div>

          <ul className='flex flex-wrap gap-2'>
            {project.technologies.map(tech => (
              <li key={tech}>
                <TechBadge name={tech} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
