import { Ph } from './Placeholder'
import { ArrowUpRight, Check } from 'lucide-react'
import { services, type Service } from '../data/site'
import { delay } from '../lib/delay'
import { waService } from '../lib/whatsapp'
import { SectionHeading } from './About'
import { WhatsAppIcon } from './BrandIcons'
import { ServiceIcon } from './ServiceIcon'

function img(s: Service) {
  return s.illustrative
    ? { src: `img/${s.image}-1280.webp`, srcSet: `img/${s.image}-640.webp 640w, /img/${s.image}-1280.webp 1280w` }
    : { src: `img/${s.image}.webp`, srcSet: `img/${s.image}-sm.webp 640w, /img/${s.image}.webp 1200w` }
}

function ServiceCard({ s, i }: { s: Service; i: number }) {
  const { src, srcSet } = img(s)
  return (
    <article
      id={`servico-${s.id}`}
      className="reveal group flex scroll-mt-28 flex-col border border-white/8 bg-graphite transition-colors duration-300 hover:border-white/20"
      style={delay((i % 4) * 70)}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-carbon">
        <Ph
          src={src}
          srcSet={srcSet}
          sizes="(min-width: 1280px) 22vw, (min-width: 640px) 46vw, 92vw"
          alt={s.illustrative ? '' : `${s.title}: foto real da oficina`}
          loading="lazy"
          width={1280}
          height={960}
          className="size-full object-cover transition-transform duration-700 ease-(--ease-out-quart) group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-graphite/80 via-transparent to-transparent" />
        <span className="absolute top-4 left-4 grid size-11 place-items-center bg-ink/80 text-accent backdrop-blur-sm">
          <ServiceIcon name={s.icon} className="size-5" />
        </span>
        <span className="absolute top-4 right-4 font-display text-sm font-semibold tracking-[0.18em] text-white/60 tabular-nums">
          {String(i + 1).padStart(2, '0')}
        </span>
        {s.illustrative ? (
          <span className="tag-illustrative">Imagem ilustrativa</span>
        ) : (
          <span className="pointer-events-none absolute right-2 bottom-2 rounded-sm bg-accent px-1.5 py-0.5 text-[0.62rem] font-semibold tracking-wide text-ink">
            Foto da oficina
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-[1.6rem] leading-tight font-bold tracking-wide text-white uppercase">{s.title}</h3>
        <p className="mt-3 leading-relaxed text-mist">{s.description}</p>
        <ul className="mt-5 mb-7 space-y-2 text-[0.95rem] text-white/85">
          {s.points.map((p) => (
            <li key={p} className="flex gap-2.5">
              <Check className="mt-1 size-4 shrink-0 text-accent" aria-hidden />
              {p}
            </li>
          ))}
        </ul>
        <a
          href={waService(s.title.toLowerCase())}
          target="_blank"
          rel="noopener"
          className="mt-auto flex items-center justify-between gap-3 border-t border-white/10 pt-5 font-display text-[0.98rem] font-semibold tracking-[0.08em] text-white uppercase transition-colors hover:text-accent"
        >
          <span className="flex items-center gap-2.5">
            <WhatsAppIcon className="size-[1.05rem] text-accent" />
            Solicitar orçamento
          </span>
          <ArrowUpRight className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
          <span className="sr-only">de {s.title} pelo WhatsApp</span>
        </a>
      </div>
    </article>
  )
}

export default function Services() {
  return (
    <section id="servicos" className="bg-ink py-24 lg:py-36">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            className="lg:col-span-7"
            index="02"
            label="Serviços"
            title={
              <>
                Do motor à parte elétrica, <span className="text-accent">linha diesel completa.</span>
              </>
            }
          />
          <p className="reveal text-lg leading-relaxed text-mist lg:col-span-5 lg:pb-2" style={delay(120)}>
            Serviços para caminhões, frotas e máquinas a diesel. Escolha o serviço e fale direto com a equipe pelo
            WhatsApp para receber seu orçamento.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((s, i) => (
            <ServiceCard key={s.id} s={s} i={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
