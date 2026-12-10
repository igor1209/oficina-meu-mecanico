import { ArrowUpRight, Gauge, HeartHandshake, MonitorCog, ShieldCheck, Siren, Truck, Star } from 'lucide-react'
import { contact, reviews } from '../data/site'
import { delay } from '../lib/delay'
import { SectionHeading } from './About'

const items = [
  { icon: Truck, title: 'Especialização em diesel', text: 'Foco na linha diesel e pesada: caminhões, frotas e máquinas a diesel.' },
  { icon: HeartHandshake, title: 'Atendimento humano, de perto', text: 'A fundadora acompanha o atendimento, do recebimento do veículo à entrega.' },
  { icon: MonitorCog, title: 'Diagnóstico com equipamento', text: 'Bancadas de teste de bicos e diagnóstico eletrônico para achar a causa real.' },
  { icon: Gauge, title: 'Experiência com frotas', text: 'Gestão de manutenção para transportadoras, logística e indústria.' },
  { icon: Siren, title: 'Socorro mecânico', text: 'Estrutura para resgate quando o caminhão para na estrada.' },
  { icon: ShieldCheck, title: 'Transparência', text: 'O cliente entende o que precisa ser feito antes de aprovar o serviço.' },
]

export default function Differentials() {
  return (
    <section id="diferenciais" className="relative overflow-hidden bg-ink py-24 lg:py-36">
      <div className="container-x">
        <SectionHeading
          index="04"
          label="Diferenciais"
          title={
            <>
              Por que confiar <span className="text-accent">o seu bruto</span> à Meu Mecânico.
            </>
          }
          className="max-w-4xl"
        />

        <div className="mt-14 grid border-t border-l border-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it, i) => (
            <div
              key={it.title}
              className="reveal group border-r border-b border-white/10 p-7 transition-colors duration-300 hover:bg-graphite lg:p-9"
              style={delay((i % 3) * 70)}
            >
              <it.icon className="size-8 text-accent transition-transform duration-300 group-hover:-translate-y-0.5" strokeWidth={1.5} aria-hidden />
              <h3 className="mt-6 font-display text-2xl font-bold tracking-wide text-white uppercase">{it.title}</h3>
              <p className="mt-2.5 leading-relaxed text-mist">{it.text}</p>
            </div>
          ))}
        </div>

        {/* Avaliações públicas do Google */}
        <div className="mt-20 grid gap-10 lg:mt-28 lg:grid-cols-12">
          <div className="reveal lg:col-span-4">
            <p className="eyebrow text-steel">O que dizem os clientes</p>
            <p className="mt-4 flex items-end gap-4">
              <span className="font-display text-[5.5rem] leading-none font-bold text-white">{contact.rating.score}</span>
              <span className="pb-3">
                <span className="flex text-accent" aria-label="Nota 4,6 de 5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-5 fill-current" aria-hidden />
                  ))}
                </span>
                <span className="mt-1 block text-sm text-steel">{contact.rating.count} avaliações no Google</span>
              </span>
            </p>
            <a
              href={contact.mapsUrl}
              target="_blank"
              rel="noopener"
              className="mt-6 inline-flex items-center gap-2 font-display text-sm font-semibold tracking-[0.12em] text-white uppercase hover:text-accent"
            >
              Ver todas no Google <ArrowUpRight className="size-4" aria-hidden />
            </a>
          </div>
          <div className="grid gap-4 md:grid-cols-3 lg:col-span-8">
            {reviews.map((r, i) => (
              <figure key={r.name} className="reveal flex flex-col border border-white/10 bg-graphite p-6" style={delay(i * 80)}>
                <blockquote className="flex-1 leading-relaxed text-white/90">“{r.text}”</blockquote>
                <figcaption className="mt-5 text-sm text-steel">{r.name} · Google</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
