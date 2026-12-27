/** Names with a line of explanation each, in as many columns as `className` asks for. */
export function FeatureList({ items, className = '' }: { items: { name: string; text: string }[]; className?: string }) {
  return (
    <dl className={`grid gap-x-10 gap-y-5 ${className}`}>
      {items.map((f) => (
        <div key={f.name}>
          <dt className="font-display text-xl font-bold">{f.name}</dt>
          <dd>{f.text}</dd>
        </div>
      ))}
    </dl>
  )
}
