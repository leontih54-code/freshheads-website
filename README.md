# FRESHHEADS — сайт барбершопу (неофіційне демо)

Односторінковий сайт барбершопу FRESHHEADS (м. Хмельницький) на Next.js App Router, React, TypeScript, Tailwind CSS та Lucide React.

> Це неофіційний демонстраційний сайт, а не офіційний сайт закладу.

## Запуск локально

Потрібен Node.js 20+ та pnpm.

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # продакшн-збірка
pnpm start      # запуск зібраної версії
```

## Що де редагувати

| Що | Файл |
| --- | --- |
| Телефон, адреса, Instagram, посилання на запис, Google Maps | `lib/site.ts` → `site` |
| Пункти меню | `lib/site.ts` → `navItems` |
| Послуги, тривалість, ціни | `lib/site.ts` → `serviceGroups` |
| Фото галереї | `lib/site.ts` → `galleryImages` + файли в `public/images/gallery/` |
| Відгуки | `lib/site.ts` → `reviews` |
| Тексти розділів | `components/*.tsx` |
| Кольори та шрифти | `app/globals.css`, `app/layout.tsx` |
| SEO (title, description, Open Graph) | `app/layout.tsx` |
| Фавікон | `public/icon.svg` |

### Фото

Галерея містить **лише справжні фото робіт FRESHHEADS** (оригінальні файли без змін у `public/images/gallery/`). Героблок і «Про нас» поки використовують ілюстративні фото атмосфери.

Щоб додати нові роботи в галерею:

1. Покладіть оригінальний файл у `public/images/gallery/`.
2. Додайте запис у `galleryImages` у `lib/site.ts` (`src`, `title`, `alt`, `width`, `height`). Сітка автоматично продовжує асиметричний ритм.

### Відгуки

Додавайте лише справжні відгуки з посиланням на джерело:

```ts
export const reviews: Review[] = [
  { author: 'Ім’я', text: 'Текст відгуку', rating: 5, source: 'Google', url: 'https://...' },
]
```

Поки масив порожній, показується акуратний блок із посиланнями на Google Карти та Instagram.

## Деплой

**Vercel (рекомендовано):** завантажте проєкт на GitHub, імпортуйте його на [vercel.com/new](https://vercel.com/new) і натисніть Deploy. Додатково можна задати змінну `NEXT_PUBLIC_SITE_URL` (наприклад, `https://freshheads.example`) для коректних абсолютних посилань Open Graph.

**Інший хостинг з Node.js:** `pnpm install && pnpm build && pnpm start`.

Усі зображення зберігаються локально в `public/images/`, тому працюють після деплою без зовнішніх сервісів.
