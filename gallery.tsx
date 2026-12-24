'use client'

import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { Instagram } from '@/components/instagram-icon'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { galleryImages, site } from '@/lib/site'
import { cn } from '@/lib/utils'

// Repeating 6-tile editorial rhythm: wide/narrow pairs that alternate sides, with staggered offsets.
const layout = [
  { tile: 'col-span-2 md:col-span-7', sizes: '(min-width: 768px) 58vw, 100vw' },
  { tile: 'md:col-span-5 md:mt-32', sizes: '(min-width: 768px) 42vw, 50vw' },
  { tile: 'md:col-span-5', sizes: '(min-width: 768px) 42vw, 50vw' },
  { tile: 'col-span-2 md:col-span-7 md:-mt-24', sizes: '(min-width: 768px) 58vw, 100vw' },
  { tile: 'md:col-span-6', sizes: '(min-width: 768px) 50vw, 50vw' },
  { tile: 'md:col-span-6 md:mt-20', sizes: '(min-width: 768px) 50vw, 50vw' },
]

export function Gallery() {
  const [active, setActive] = useState<number | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const touchX = useRef<number | null>(null)
  const count = galleryImages.length

  const close = useCallback(() => setActive(null), [])
  const step = useCallback(
    (dir: 1 | -1) => setActive((i) => (i === null ? i : (i + dir + count) % count)),
    [count],
  )

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (active !== null && !dialog.open) dialog.showModal()
    if (active === null && dialog.open) dialog.close()
  }, [active])

  useEffect(() => {
    if (active === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active, step])

  const current = active !== null ? galleryImages[active] : null

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="bg-card py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <Reveal>
            <SectionHeading id="gallery-title" eyebrow="Галерея" title="Наші роботи" />
          </Reveal>
          <Reveal delay={100}>
            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-foreground transition-colors hover:text-primary"
            >
              <Instagram className="size-4" aria-hidden="true" />
              Більше робіт — в Instagram {site.instagramHandle}
            </a>
          </Reveal>
        </div>

        <ul className="mt-14 grid grid-cols-2 items-start gap-3 md:grid-cols-12 md:gap-6">
          {galleryImages.map((img, i) => {
            const slot = layout[i % layout.length]
            return (
              <li key={img.src} className={slot.tile}>
                <Reveal delay={(i % 3) * 100}>
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    className="group relative block aspect-[4/5] w-full overflow-hidden bg-background focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                    aria-label={`Відкрити фото: ${img.title}`}
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes={slot.sizes}
                      quality={90}
                      className="object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
                    />
                    <span className="pointer-events-none absolute inset-0 border border-primary/0 transition-colors duration-500 group-hover:border-primary/60" />
                    <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-background/85 to-transparent p-3 pt-12 opacity-100 transition-opacity duration-500 md:p-5 md:pt-16 md:opacity-0 md:group-hover:opacity-100">
                      <span className="text-left font-serif text-base leading-tight text-foreground md:text-2xl">
                        {img.title}
                      </span>
                      <span className="hidden text-xs tracking-[0.2em] text-primary uppercase md:inline">Дивитись</span>
                    </span>
                  </button>
                </Reveal>
              </li>
            )
          })}
        </ul>
      </div>

      <dialog
        ref={dialogRef}
        onClose={close}
        onClick={(e) => e.target === e.currentTarget && close()}
        aria-label="Перегляд фото"
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-background/95 p-0 text-foreground backdrop:bg-background/80"
      >
        {current && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between px-5 py-4">
              <span className="text-sm tabular-nums text-muted-foreground" aria-live="polite">
                {(active ?? 0) + 1} / {count}
              </span>
              <button
                type="button"
                onClick={close}
                aria-label="Закрити"
                className="flex size-11 items-center justify-center border transition-colors hover:border-primary hover:text-primary"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>
            <div
              className="relative flex flex-1 items-center justify-center px-4 pb-4"
              onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
              onTouchEnd={(e) => {
                if (touchX.current === null) return
                const dx = e.changedTouches[0].clientX - touchX.current
                if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1)
                touchX.current = null
              }}
            >
              <div key={current.src} className="lightbox-in relative size-full max-w-4xl">
                <Image
                  src={current.src}
                  alt={current.alt}
                  fill
                  sizes="(min-width: 1024px) 56rem, 100vw"
                  quality={95}
                  className="object-contain"
                  priority
                />
              </div>
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Попереднє фото"
                className="absolute left-3 flex size-12 items-center justify-center border bg-background/70 transition-colors hover:border-primary hover:text-primary md:left-8"
              >
                <ChevronLeft className="size-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Наступне фото"
                className="absolute right-3 flex size-12 items-center justify-center border bg-background/70 transition-colors hover:border-primary hover:text-primary md:right-8"
              >
                <ChevronRight className="size-5" aria-hidden="true" />
              </button>
            </div>
            <p className="px-5 pb-6 text-center font-serif text-lg text-foreground">{current.title}</p>
          </div>
        )}
      </dialog>
    </section>
  )
}
