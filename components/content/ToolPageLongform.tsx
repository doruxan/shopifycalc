import Link from 'next/link'
import type { ToolPageContent } from '@/content/tool-pages/types'

export function ToolPageLongform({ content }: { content: ToolPageContent }) {
  return (
    <div className="max-w-3xl mx-auto px-4 pb-14">
      <div className="prose prose-lg max-w-none">
        {content.sections.map((s) => (
          <section key={s.heading}>
            <h2>{s.heading}</h2>
            {s.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
            {s.bullets?.length ? (
              <ul>
                {s.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}

        <section>
          <h2>FAQs</h2>
          {content.faqs.map((f) => (
            <details key={f.question} className="mb-3">
              <summary className="cursor-pointer">{f.question}</summary>
              <div className="mt-2">
                <p>{f.answer}</p>
              </div>
            </details>
          ))}
        </section>

        <section>
          <h2>Related Shopify tools</h2>
          <ul>
            {content.relatedTools.map((t) => (
              <li key={t.href}>
                <Link className="text-primary-700 hover:underline" href={t.href}>
                  {t.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}



