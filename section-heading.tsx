import { cn } from '@/lib/utils'

export function SectionHeading({
  eyebrow,
  title,
  className,
  id,
}: {
  eyebrow: string
  title: string
  className?: string
  id?: string
}) {
  return (
    <div className={cn('flex flex-col gap-4', className)}>
      <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-primary">
        <span aria-hidden="true" className="h-px w-8 bg-primary" />
        {eyebrow}
      </p>
      <h2 id={id} className="font-serif text-4xl leading-tight text-balance text-foreground md:text-6xl">
        {title}
      </h2>
    </div>
  )
}
