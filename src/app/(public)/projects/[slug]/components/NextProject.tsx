import { ProjectsListType } from '@/types/ProjectsListType'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

const focusRing =
  'rounded-sm outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50'

export const NextProject = ({ project }: { project: ProjectsListType }) => {
  return (
    <nav
      aria-label='More projects'
      className='flex flex-col gap-8 border-t border-muted-foreground/15 pt-8 sm:flex-row sm:items-end sm:justify-between'
    >
      <Link
        href={`/projects/${project.slug}`}
        className={`group flex flex-col gap-2 ${focusRing}`}
      >
        <span className='text-sm text-muted-foreground'>Next project</span>
        <span className='flex items-center gap-3 text-2xl sm:text-4xl font-semibold tracking-tight'>
          <span className='bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-[position:0_100%] bg-no-repeat pb-1 transition-[background-size] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:bg-[length:100%_2px] motion-reduce:transition-none'>
            {project.name}
          </span>
          <ArrowRight
            aria-hidden
            className='size-5 sm:size-7 shrink-0 text-muted-foreground transition-[translate,color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-1 group-hover:text-foreground motion-reduce:transition-none'
          />
        </span>
      </Link>

      <div className='flex gap-6 text-sm text-muted-foreground'>
        <Link
          href='/projects'
          className={`-my-2.5 py-2.5 transition-colors duration-200 hover:text-foreground ${focusRing}`}
        >
          All projects
        </Link>
        <Link
          href='/contact'
          className={`-my-2.5 py-2.5 transition-colors duration-200 hover:text-foreground ${focusRing}`}
        >
          Work with me
        </Link>
      </div>
    </nav>
  )
}
