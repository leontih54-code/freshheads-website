import Image from 'next/image'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

const principles = [
  {
    title: 'Індивідуальний підхід',
    text: 'Перед роботою ми говоримо з вами: про ваш ритм життя, звички в укладці та бажаний результат. Форма підбирається під тип волосся та риси обличчя.',
  },
  {
    title: 'Увага до деталей',
    text: 'Чисті лінії, акуратні переходи та охайна окантовка. Саме дрібниці роблять стрижку завершеною і дозволяють їй гарно виглядати довше.',
  },
  {
    title: 'Атмосфера',
    text: 'Спокійний простір, де можна відпочити від поспіху, поговорити або просто помовчати. Час у кріслі барбера — це час для себе.',
  },
]

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-card py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 md:px-8 lg:grid-cols-12 lg:gap-16">
        <Reveal className="relative lg:col-span-5">
          <div className="relative aspect-[4/5] w-full overflow-hidden">
            <Image
              src="/images/about.png"
              alt="Бритва, ножиці, гребінець і помазок на дерев’яній стільниці"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
          <div aria-hidden="true" className="absolute -bottom-4 -right-4 -z-0 hidden h-full w-full border border-primary/40 md:block" />
        </Reveal>

        <div className="flex flex-col gap-10 lg:col-span-7 lg:pt-8">
          <Reveal>
            <SectionHeading id="about-title" eyebrow="Про нас" title="Більше, ніж просто стрижка" />
          </Reveal>
          <Reveal delay={100}>
            <div className="flex max-w-2xl flex-col gap-5 text-base leading-relaxed text-muted-foreground md:text-lg">
              <p>
                FRESHHEADS — барбершоп у Хмельницькому, де чоловіча стрижка є ремеслом. Ми працюємо з класичними
                та сучасними формами: від акуратного фейду до подовжених стрижок, від охайної окантовки до повного
                догляду за бородою.
              </p>
              <p>
                Для нас важливо, щоб образ відповідав вашому характеру, а не лише трендам. Тому кожен візит
                починається з розмови і закінчується результатом, який легко підтримувати вдома.
              </p>
            </div>
          </Reveal>
          <ul className="grid gap-8 border-t pt-10 md:grid-cols-3">
            {principles.map((p, i) => (
              <li key={p.title}>
                <Reveal delay={150 + i * 100} className="flex flex-col gap-3">
                  <h3 className="font-serif text-2xl text-foreground">{p.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{p.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
