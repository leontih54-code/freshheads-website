import { Clock } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { serviceGroups, site } from '@/lib/site'

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <Reveal>
            <SectionHeading id="services-title" eyebrow="Послуги та ціни" title="Прайс FRESHHEADS" />
          </Reveal>
          <Reveal delay={100} className="max-w-sm">
            <p className="text-sm leading-relaxed text-muted-foreground">
              Остаточна вартість у межах діапазону залежить від довжини волосся, складності роботи та обраного
              майстра. Точну ціну видно під час онлайн-запису.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-x-16 gap-y-14 lg:grid-cols-2">
          {serviceGroups.map((group, gi) => (
            <Reveal key={group.title} delay={(gi % 2) * 100}>
              <h3 className="flex items-baseline gap-4 font-serif text-3xl text-primary">
                {group.title}
                <span aria-hidden="true" className="h-px flex-1 bg-border" />
              </h3>
              <ul className="mt-4">
                {group.items.map((s) => (
                  <li
                    key={s.name}
                    className="flex flex-col gap-2 border-b py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                  >
                    <div className="flex min-w-0 flex-col gap-1">
                      <span className="text-base font-medium leading-snug text-foreground md:text-lg">{s.name}</span>
                      <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                        <Clock className="size-3.5" aria-hidden="true" />
                        {s.duration}
                      </span>
                    </div>
                    <span className="shrink-0 whitespace-nowrap font-serif text-2xl text-foreground">{s.price}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}

          <Reveal className="flex flex-col justify-center gap-6 bg-card p-8 md:p-10">
            <p className="font-serif text-3xl leading-tight text-balance text-foreground">
              Оберіть послугу, майстра та зручний час онлайн
            </p>
            <a
              href={site.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center bg-primary px-8 py-4 text-sm font-semibold uppercase tracking-[0.22em] text-primary-foreground transition-colors hover:bg-foreground sm:w-fit"
            >
              Записатися
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
