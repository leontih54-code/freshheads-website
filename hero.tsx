import Image from 'next/image'
import { ArrowDown, MapPin } from 'lucide-react'
import { site } from '@/lib/site'

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative isolate flex min-h-[100svh] items-end overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/hero.png"
          alt="Барберське крісло в приміщенні з теплим бронзовим світлом"
          fill
          priority
          sizes="100vw"
          className="animate-slow-zoom object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/20 to-transparent" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-5 pt-32 pb-16 md:px-8 md:pb-24">
        <p
          className="animate-rise flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-primary"
          style={{ animationDelay: '100ms' }}
        >
          <MapPin className="size-4" aria-hidden="true" />
          Барбершоп · Хмельницький
        </p>
        <h1
          id="hero-title"
          className="animate-rise mt-6 max-w-4xl font-serif text-5xl leading-[1.02] text-balance text-foreground sm:text-7xl lg:text-8xl"
          style={{ animationDelay: '250ms' }}
        >
          Твій стиль. <em className="text-primary">Твій характер.</em>
        </h1>
        <p
          className="animate-rise mt-6 max-w-xl text-lg leading-relaxed text-foreground/80 md:text-xl"
          style={{ animationDelay: '400ms' }}
        >
          Чоловічі стрижки та догляд у FRESHHEADS
        </p>
        <div
          className="animate-rise mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4"
          style={{ animationDelay: '550ms' }}
        >
          <a
            href={site.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-primary px-8 py-4 text-sm font-semibold uppercase tracking-[0.22em] text-primary-foreground transition-colors hover:bg-foreground"
          >
            Записатися
          </a>
          <a
            href="#services"
            className="inline-flex items-center justify-center gap-2 border border-foreground/30 px-8 py-4 text-sm font-semibold uppercase tracking-[0.22em] text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            Наші послуги
            <ArrowDown className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
