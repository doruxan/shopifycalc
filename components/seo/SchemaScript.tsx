export function SchemaScript({ schemas }: { schemas: unknown[] }) {
  if (!schemas?.length) return null
  return (
    <>
      {schemas.map((schema, idx) => (
        <script
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          key={idx}
          type="application/ld+json"
        />
      ))}
    </>
  )
}



