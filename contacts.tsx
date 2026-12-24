import type { ComponentType, SVGProps } from 'react'
import { CalendarCheck, MapPin, Phone } from 'lucide-react'
import { Instagram } from '@/components/instagram-icon'

type LucideIcon = ComponentType<SVGProps<SVGSVGElement>>
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { site } from '@/lib/site'

type ContactItem = { icon: LucideIcon; label: string; value: string; href: string; external: boolean }

const items: ContactItem[] = [
  { icon: MapPin, label: 'Адреса', value: `${site.city}, ${site.street}`, href: site.mapsUrl, external: true },
  { icon: Phone, label: 'Телефон', value: site.phoneDisplay, href: site.phoneHref, external: false },
  { icon: Instagram, label: 'Instagram', value: site.instagramHandle, href: site.instagramUrl, external: true },
  { icon: CalendarCheck, label: 'Онлайн-запис', value: 'Altegio', href: site.bookingUrl, external: true },
]

export function Contacts() {
  return (
    <section id="contacts" aria-labelledby="contacts-title" className="bg-card py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 md:px-8 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col gap-10">
          <Reveal>
            <SectionHeading id="contacts-title" eyebrow="Контакти" title="Чекаємо на вас у FRESHHEADS" />
          </Reveal>
          <address className="not-italic">
            <ul className="flex flex-col">
              {items.map((item, i) => (
                <li key={item.label}>
                  <Reveal delay={i * 80}>
                    <a
                      href={item.href}
                      {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="group flex items-center gap-5 border-b py-5 transition-colors hover:border-primary"
                    >
                      <span className="flex size-12 shrink-0 items-center justify-center border text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                        <item.icon className="size-5" aria-hidden="true" />
                      </span>
                      <span className="flex min-w-0 flex-col gap-1">
                        <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{item.label}</span>
                        <span className="text-lg break-words text-foreground transition-colors group-hover:text-primary">
                          {item.value}
                        </span>
                      </span>
                    </a>
                  </Reveal>
                </li>
              ))}
            </ul>
          </address>
          <Reveal>
            <a
              href={site.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center bg-primary px-8 py-4 text-sm font-semibold uppercase tracking-[0.22em] text-primary-foreground transition-colors hover:bg-foreground sm:w-fit"
            >
              Записатися онлайн
            </a>
          </Reveal>
        </div>

        <Reveal delay={150} className="relative min-h-[360px] overflow-hidden border lg:min-h-full">
          <iframe
            title="FRESHHEADS на карті: Хмельницький, вул. Зарічанська, 11Б"
            src={site.mapsEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 size-full grayscale invert-[0.92] contrast-[0.9]"
          />
        </Reveal>
      </div>
    </section>
  )
}
