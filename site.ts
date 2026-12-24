export const site = {
  name: 'FRESHHEADS',
  city: 'м. Хмельницький',
  street: 'вул. Зарічанська, 11Б',
  phoneDisplay: '+38 098 400 84 80',
  phoneHref: 'tel:+380984008480',
  instagramHandle: '@freshheads.khm',
  instagramUrl: 'https://www.instagram.com/freshheads.khm/',
  bookingUrl: 'https://n257792.alteg.io/company/251668/about',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('FRESHHEADS, вул. Зарічанська, 11Б, Хмельницький'),
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=' +
    encodeURIComponent('вул. Зарічанська, 11Б, Хмельницький') +
    '&z=16&output=embed',
} as const

export const navItems = [
  { label: 'Головна', href: '#home' },
  { label: 'Про нас', href: '#about' },
  { label: 'Послуги', href: '#services' },
  { label: 'Галерея', href: '#gallery' },
  { label: 'Відгуки', href: '#reviews' },
  { label: 'Контакти', href: '#contacts' },
] as const

export type Service = { name: string; duration: string; price: string }

export const serviceGroups: { title: string; items: Service[] }[] = [
  {
    title: 'Стрижки',
    items: [
      { name: 'Чоловіча Стрижка', duration: '1 год', price: '500–800 ₴' },
      { name: 'Стрижка під насадку (фейд)', duration: '45 хв', price: '550–650 ₴' },
      { name: 'Дитяча стрижка', duration: '45 хв', price: '450–700 ₴' },
      { name: 'Подовжена стрижка', duration: '1 год', price: '600–800 ₴' },
      { name: 'Підліткова стрижка', duration: '1 год', price: '600–700 ₴' },
    ],
  },
  {
    title: 'Борода',
    items: [
      { name: 'Стрижка бороди', duration: '45 хв', price: '450–650 ₴' },
      { name: 'Окантовка бороди', duration: '30 хв', price: '350–400 ₴' },
    ],
  },
  {
    title: 'Комплекси',
    items: [
      { name: 'Чоловіча стрижка + борода', duration: '1 год 30 хв', price: '800–1 250 ₴' },
      { name: 'Чоловіча стрижка і Борода', duration: '1 год 45 хв', price: '900 ₴' },
      { name: 'Стрижка під насадку і Борода', duration: '1 год 30 хв', price: '800–1 150 ₴' },
    ],
  },
  {
    title: 'Догляд і додаткові послуги',
    items: [
      { name: 'Укладка зачіски', duration: '30 хв', price: '200 ₴' },
      { name: 'Камуфлювання сивини', duration: '30 хв', price: '450–550 ₴' },
      { name: 'Пілінг шкіри голови', duration: '15 хв', price: '300 ₴' },
      { name: 'Гоління шейвером під', duration: '35 хв', price: '400 ₴' },
      { name: 'Воскова дипіляція (брови, ніс, міжбрівка)', duration: '15 хв', price: '150–350 ₴' },
      { name: 'Ламінування віхря на волоссі', duration: '15 хв', price: '350 ₴' },
    ],
  },
  {
    title: 'Фарбування та завивка',
    items: [
      { name: 'Бразильське фарбування волосся', duration: '3 год', price: '2 000–3 500 ₴' },
      { name: 'Біозавивка волосся', duration: '3 год', price: '2 500–4 500 ₴' },
    ],
  },
]

export type GalleryImage = { src: string; title: string; alt: string; width: number; height: number }

// Authentic FRESHHEADS work. Files are stored unmodified in public/images/gallery/.
export const galleryImages: GalleryImage[] = [
  {
    src: '/images/gallery/work-long-taper.jpeg',
    title: 'Подовжена стрижка з тейпером',
    alt: 'Подовжена чоловіча стрижка з укладкою назад і акуратним тейпером на скронях, вигляд збоку',
    width: 1284,
    height: 1694,
  },
  {
    src: '/images/gallery/work-skin-fade-beard.jpeg',
    title: 'Скін-фейд і борода',
    alt: 'Коротка стрижка зі скін-фейдом та оформлена густа борода, профіль клієнта',
    width: 1284,
    height: 1680,
  },
  {
    src: '/images/gallery/work-drop-fade.jpeg',
    title: 'Кроп із фейдом',
    alt: 'Текстурний кроп із плавним фейдом на потилиці та скронях, вигляд ззаду збоку',
    width: 1284,
    height: 1658,
  },
  {
    src: '/images/gallery/work-kids-cut.jpeg',
    title: 'Дитяча стрижка',
    alt: 'Дитяча стрижка: світле подовжене волосся з чубчиком і м’яким переходом на потилиці',
    width: 1284,
    height: 1681,
  },
  {
    src: '/images/gallery/work-low-taper.jpeg',
    title: 'Текстура з низьким тейпером',
    alt: 'Темна текстурна стрижка з низьким тейпером біля вуха, вигляд збоку',
    width: 1284,
    height: 1651,
  },
  {
    src: '/images/gallery/work-textured-crop.jpeg',
    title: 'Текстурна стрижка з фейдом',
    alt: 'Текстурна стрижка з фейдом на скронях і потилиці, вигляд збоку',
    width: 1284,
    height: 1691,
  },
]

export type Review = { author: string; text: string; rating: number; source: string; url: string }

// Add only genuine, verifiable reviews here (e.g. copied from Google Maps with a link to the source).
export const reviews: Review[] = []
