import { cn } from '@/lib/utils'

export function Logo({ className }: { className?: string }) {
  return (
    <a
      href="#home"
      className={cn('group inline-flex items-center gap-3', className)}
      aria-label="FRESHHEADS — на головну"
    >
      <span
        aria-hidden="true"
        className="flex size-9 items-center justify-center border border-primary font-serif text-lg leading-none text-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground"
      >
        FH
      </span>
      <span className="font-sans text-sm font-semibold tracking-[0.32em] text-foreground">FRESHHEADS</span>
    </a>
  )
}
