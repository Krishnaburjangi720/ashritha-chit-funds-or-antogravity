interface SectionHeadingProps {
  readonly eyebrow?: string
  readonly title: string
  readonly description?: string
  readonly id?: string
}

export function SectionHeading({ eyebrow, title, description, id }: SectionHeadingProps) {
  return (
    <div className="max-w-3xl">
      {eyebrow ? (
        <div className="mb-2.5 flex items-center gap-3">
          <span className="inline-block h-[1px] w-7 bg-brass" aria-hidden="true" />
          <p className="text-xs font-semibold tracking-[0.16em] text-navy uppercase">{eyebrow}</p>
        </div>
      ) : null}
      <h2 id={id} className="font-serif text-2xl leading-snug font-semibold text-navy sm:text-3xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-base leading-relaxed text-ink-muted sm:text-[17px]">{description}</p>
      ) : null}
    </div>
  )
}