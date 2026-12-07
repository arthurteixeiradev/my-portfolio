export type ProjectHighlightType = {
  title: string
  text: string
}

export type ProjectsListType = {
  slug: string
  year: string
  name: string
  description: string
  madeAt: string
  madeAtLink: string
  image: string
  icon: string
  link: string
  technologies: string[]
  summary?: string
  role?: string
  period?: string
  overview?: string[]
  highlights?: ProjectHighlightType[]
}
