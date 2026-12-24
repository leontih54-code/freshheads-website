import { MapPin, Phone } from 'lucide-react'
import { Instagram } from '@/components/instagram-icon'
import { Logo } from '@/components/logo'
import { navItems, site } from '@/lib/site'

export function SiteFooter() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t py-16">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 md:px-8">
        <div className="flex flex-col justify-between gap-10 lg:flex-row">
          <div className="flex max-w-xs flex-col gap-5">
            <Logo />
            <p className="text-sm leading-relaxed text-muted-foreground">
              Чоловічі стрижки та догляд у Хмельницькому.
            </p>
          </div>

          <nav aria-label="Навігація у футері">
            <ul className="grid grid-cols-2 gap-x-12 gap-y-3 sm:grid-cols-3">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-sm text-foreground/80 transition-colors hover:text-primary">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="flex flex-col gap-3 text-sm">
            <li>
              <a href={site.phoneHref} className="flex items-center gap-2 text-foreground/80 hover:text-primary">
                <Phone className="size-4 text-primary" aria-hidden="true" />
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-foreground/80 hover:text-primary"
              >
                <Instagram className="size-4 text-primary" aria-hidden="true" />
                {site.instagramHandle}
              </a>
            </li>
            <li>
              <a
                href={site.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-foreground/80 hover:text-primary"
              >
                <MapPin className="size-4 text-primary" aria-hidden="true" />
                {site.city}, {site.street}
              </a>
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-2 border-t pt-8 text-xs text-muted-foreground sm:flex-row sm:justify-between">
          <p>© {year} FRESHHEADS. Усі права захищено.</p>
          <p>Неофіційний демонстраційний сайт.</p>
        </div>
      </div>
    </footer>
  )
}
