import { Ph } from './Placeholder'
import { ArrowRight, Star } from 'lucide-react'
import { delay } from '../lib/delay'
import { contact, services } from '../data/site'
import { waLink } from '../lib/whatsapp'
import { WhatsAppIcon } from './BrandIcons'
import { ServiceIcon } from './ServiceIcon'

const facts = [
  { value: 'Desde 2018', label: 'à frente da oficina em Recife' },
  { value: '100% diesel', label: 'linha pesada e frotas' },
  { value: 'Socorro', label: 'mecânico e elétrico' },
]

export default function Hero() {
  return (
    <section id="inicio" className="relative isolate flex min-h-[100svh] flex-col bg-ink">
      <Ph
        src="img/hero-1280.webp"
        srcSet="img/hero-768.webp 768w, img/hero-1280.webp 1280w, img/hero-2560.webp 2560w"
        sizes="100vw"
        alt=""
        fetchPriority="high"
        className="absolute inset-0 -z-10 size-full object-cover object-[70%_center]"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/80 to-ink/10" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-transparent to-transparent" />
      <span className="tag-illustrative right-4 bottom-[8.5rem] sm:right-6 lg:bottom-32">Imagem ilustrativa</span>

      <div className="container-x flex flex-1 flex-col justify-center pt-32 pb-12 lg:pt-40">
        <div className="max-w-[46rem]">
          <p className="eyebrow reveal flex items-center gap-3 text-accent">
            <span className="h-px w-10 bg-accent" />
            Oficina especializada em linha diesel · Recife – PE
          </p>
          <h1 className="display reveal mt-6 text-[clamp(2.75rem,8vw,5.9rem)] text-white" style={delay(80)}>
            Especialistas em soluções mecânicas para <span className="text-accent">veículos diesel.</span>
          </h1>
          <p className="reveal mt-6 max-w-[34rem] text-lg leading-relaxed text-mist sm:text-xl" style={delay(160)}>
            Experiência, estrutura e confiança para manter sua operação sempre em movimento.
          </p>
          <div className="reveal mt-9 flex flex-col gap-3 sm:flex-row" style={delay(240)}>
            <a href={waLink()} target="_blank" rel="noopener" className="btn btn-accent">
              <WhatsAppIcon className="size-[1.15rem]" /> Solicitar orçamento
            </a>
            <a href="#servicos" className="btn btn-ghost">
              Conhecer nossos serviços <ArrowRight className="size-[1.1rem]" />
            </a>
          </div>
        </div>
      </div>

      {/* Faixa de credenciais */}
      <div className="border-t border-white/10 bg-ink/70 backdrop-blur-sm">
        <div className="container-x grid grid-cols-2 lg:grid-cols-4">
          <a
            href={contact.mapsUrl}
            target="_blank"
            rel="noopener"
            className="group flex flex-col justify-center gap-1 border-r border-white/10 py-5 pr-4 lg:py-6"
          >
            <span className="flex items-center gap-2 font-display text-2xl font-bold text-white">
              {contact.rating.score}
              <span className="flex text-accent" aria-hidden>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-3.5 fill-current" />
                ))}
              </span>
            </span>
            <span className="text-sm text-steel group-hover:text-mist">
              {contact.rating.count} avaliações no Google
            </span>
          </a>
          {facts.map((f, i) => (
            <div
              key={f.value}
              className={`flex flex-col justify-center gap-1 border-white/10 py-5 pl-4 lg:py-6 lg:pl-8 ${i === 0 ? 'lg:border-r' : ''} ${i === 1 ? 'border-t border-r pl-0 lg:border-t-0 lg:pl-8' : ''} ${i === 2 ? 'border-t lg:border-t-0' : ''}`}
            >
              <span className="font-display text-2xl font-bold text-white">{f.value}</span>
              <span className="text-sm text-steel">{f.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function CategoryBar() {
  return (
    <nav aria-label="Serviços" className="border-b border-white/8 bg-graphite">
      <ul className="container-x flex snap-x gap-0 overflow-x-auto [scrollbar-width:none] lg:justify-between">
        {services.map((s) => (
          <li key={s.id} className="shrink-0 snap-start">
            <a
              href={`#servico-${s.id}`}
              className="group flex items-center gap-2.5 py-5 pr-7 font-display text-[0.95rem] font-semibold tracking-[0.06em] text-mist uppercase transition-colors hover:text-white lg:pr-0"
            >
              <span className="grid size-9 place-items-center border border-white/12 text-accent transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-ink">
                <ServiceIcon name={s.icon} className="size-[1.1rem]" />
              </span>
              {s.short}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
