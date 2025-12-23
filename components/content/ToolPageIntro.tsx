import type { ToolPageContent } from '@/content/tool-pages/types'

export function ToolPageIntro({ content }: { content: ToolPageContent }) {
  return (
    <header className="max-w-3xl mx-auto px-4 pt-10 pb-8">
      <h1 className="text-3xl md:text-4xl font-bold text-gray-900">{content.title}</h1>
      <p className="mt-4 text-lg text-gray-700">{content.description}</p>
      <div className="mt-6 space-y-4 text-gray-700">
        {content.intro.map((p, idx) => (
          <p key={idx}>{p}</p>
        ))}
      </div>
    </header>
  )
}



