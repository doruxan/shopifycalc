export type ToolFaq = {
  question: string
  answer: string
}

export type ToolContentSection = {
  heading: string
  paragraphs: string[]
  bullets?: string[]
}

export type ToolPageContent = {
  slug: string // route slug, e.g. 'shopify-profit-calculator'
  href: string // canonical path with trailing slash
  title: string // H1
  description: string // short meta/intro summary
  intro: string[] // opening paragraphs above tool UI
  sections: ToolContentSection[] // longform content below tool UI
  faqs: ToolFaq[]
  relatedTools: Array<{ href: string; name: string }>
  primaryKeyword: string
}



