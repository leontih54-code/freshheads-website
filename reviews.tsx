import { ExternalLink, Quote, Star } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { reviews, site } from '@/lib/site'

export function Reviews() {
  return (
    <section id="reviews" aria-labelledby="reviews-title" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <SectionHeading id="reviews-title" eyebrow="Відгуки" title="Що кажуть клієнти" />
        </Reveal>

        {reviews.length > 0 ? (
          <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((r, i) => (
              <li key={`${r.author}-${i}`}>
                <Reveal delay={i * 80} className="flex h-full flex-col gap-6 bg-card p-8">
                  <div className="flex gap-1 text-primary" aria-label={`Оцінка ${r.rating} з 5`}>
                    {Array.from({ length: 5 }, (_, s) => (
                      <Star key={s} className="size-4" fill={s < r.rating ? 'currentColor' : 'none'} aria-hidden="true" />
                    ))}
                  </div>
                  <blockquote className="flex-1 text-base leading-relaxed text-foreground/90">{r.text}</blockquote>
                  <div className="flex items-center justify-between gap-4 border-t pt-4 text-sm">
                    <span className="font-medium text-foreground">{r.author}</span>
                    <a
                      href={r.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-muted-foreground hover:text-primary"
                    >
                      {r.source}
                      <ExternalLink className="size-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        ) : (
          <Reveal delay={100} className="mt-14">
            <div className="flex flex-col items-start gap-8 border p-8 md:flex-row md:items-center md:justify-between md:p-12">
              <div className="flex max-w-xl gap-6">
                <Quote className="size-10 shrink-0 text-primary" aria-hidden="true" />
                <div className="flex flex-col gap-3">
                  <p className="font-serif text-3xl leading-tight text-foreground">
                    Тут з’являться справжні відгуки наших гостей
                  </p>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    Ми публікуємо лише перевірені відгуки. Поки що ознайомитися з думками клієнтів можна на
                    Google Картах та в Instagram.
                  </p>
                </div>
              </div>
              <div className="flex w-full flex-col gap-3 sm:flex-row md:w-auto">
                <a
                  href={site.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border px-6 py-3 text-sm text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  Google Карти
                  <ExternalLink className="size-4" aria-hidden="true" />
                </a>
                <a
                  href={site.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border px-6 py-3 text-sm text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  Instagram
                  <ExternalLink className="size-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  )
}
