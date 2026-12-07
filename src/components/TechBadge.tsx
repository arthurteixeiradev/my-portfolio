import { Badge } from '@/components/ui/badge'

export const TechBadge = ({ name }: { name: string }) => {
  return (
    <Badge
      variant='outline'
      className='bg-teal-700/10 border-teal-600 text-teal-600 rounded-full font-semibold'
    >
      {name}
    </Badge>
  )
}
