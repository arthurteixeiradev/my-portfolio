import { TechBadge } from '@/components/TechBadge'
import { cn } from '@/lib/utils'
import { ProjectsListType } from '@/types/ProjectsListType'
import Link from 'next/link'

type FactProps = {
  label: string
  className?: string
  children: React.ReactNode
}

const Fact = ({ label, className, children }: FactProps) => {
  return (
    <div className={cn('space-y-1', className)}>
      <dt className='text-xs uppercase tracking-wide text-muted-foreground'>
        {label}
      </dt>
      <dd className='text-sm sm:text-base text-foreground tabular-nums'>
        {children}
      </dd>
    </div>
  )
}

export const ProjectFacts = ({ project }: { project: ProjectsListType }) => {
  return (
    <aside className='lg:sticky lg:top-28 lg:self-start'>
      <dl className='grid grid-cols-2 lg:grid-cols-1 gap-x-6 gap-y-6 border-t border-muted-foreground/15 pt-6'>
        <Fact label='When'>{project.period ?? project.year}</Fact>
        {project.role && (
          <Fact
            label='Role'
            className='col-span-2 lg:col-span-1'
          >
            {project.role}
          </Fact>
        )}
        <Fact label='Made at'>
          <Link
            href={project.madeAtLink}
            target='_blank'
            rel='noopener noreferrer'
            className='-my-2 inline-block rounded-sm py-2 outline-none transition-colors duration-200 hover:text-teal-600 focus-visible:ring-[3px] focus-visible:ring-ring/50'
          >
            {project.madeAt}
          </Link>
        </Fact>
        <Fact
          label='Stack'
          className='col-span-2 lg:col-span-1'
        >
          <ul className='flex flex-wrap gap-2'>
            {project.technologies.map(tech => (
              <li key={tech}>
                <TechBadge name={tech} />
              </li>
            ))}
          </ul>
        </Fact>
      </dl>
    </aside>
  )
}
