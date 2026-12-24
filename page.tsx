import { About } from '@/components/about'
import { Contacts } from '@/components/contacts'
import { Gallery } from '@/components/gallery'
import { Hero } from '@/components/hero'
import { Reviews } from '@/components/reviews'
import { Services } from '@/components/services'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { site } from '@/lib/site'

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BarberShop',
  name: site.name,
  telephone: '+380984008480',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'вул. Зарічанська, 11Б',
    addressLocality: 'Хмельницький',
    addressCountry: 'UA',
  },
  sameAs: [site.instagramUrl],
}

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <Services />
        <Gallery />
        <Reviews />
        <Contacts />
      </main>
      <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  )
}
