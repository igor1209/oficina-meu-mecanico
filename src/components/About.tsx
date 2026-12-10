import { Ph } from './Placeholder'
import { ClipboardCheck, Handshake, MessageSquareText, Truck } from 'lucide-react'
import type { ReactNode } from 'react'
import { delay } from '../lib/delay'

export function SectionHeading({
  index,
  label,
  title,
  intro,
  tone = 'dark',
  className = '',
}: {
  index: string
  label: string
  title: ReactNode
  intro?: ReactNode
  tone?: 'dark' | 'light'
  className?: string
}) {
  const light = tone === 'light'
  return (
    <div className={className}>
      <p className={`eyebrow reveal flex items-center gap-3 ${light ? 'text-ink/60' : 'text-steel'}`}>
        <span className="text-accent-deep tabular-nums">{index}</span>
        <span className={`h-px w-8 ${light ? 'bg-ink/25' : 'bg-white/25'}`} />
        {label}
      </p>
      <h2
        className={`display reveal mt-5 text-[clamp(2.4rem,5.6vw,4.4rem)] ${light ? 'text-ink' : 'text-white'}`}
        style={delay(60)}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={`reveal mt-5 max-w-2xl text-lg leading-relaxed ${light ? 'text-ink/70' : 'text-mist'}`}
          style={delay(120)}
        >
          {intro}
        </p>
      )}
    </div>
  )
}

const steps = [
  { icon: Truck, title: 'Recepção e escuta', text: 'O veículo é recebido e a necessidade do cliente é entendida antes de tudo.' },
  { icon: ClipboardCheck, title: 'Checklist e diagnóstico', text: 'Avaliação técnica para identificar a causa real do problema.' },
  { icon: MessageSquareText, title: 'Explicação transparente', text: 'O cliente sabe o que precisa ser feito, e por quê.' },
  { icon: Handshake, title: 'Acompanhamento até a entrega', text: 'Cada etapa é acompanhada de perto até o caminhão voltar para a estrada.' },
]

export default function About() {
  return (
    <section id="sobre" className="overflow-hidden bg-paper py-24 text-ink lg:py-36">
      <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-12">
        {/* Fotos reais */}
        <div className="relative self-start lg:sticky lg:top-28 lg:col-span-5">
          <figure className="reveal relative aspect-[4/5] overflow-hidden bg-carbon">
            <Ph
              src="img/r-atendimento.webp"
              srcSet="img/r-atendimento-sm.webp 640w, img/r-atendimento.webp 1272w"
              sizes="(min-width: 1024px) 38vw, 92vw"
              alt="Ana Paula Rodrigues, fundadora, atendendo um cliente na recepção da oficina"
              width={1272}
              height={1400}
              loading="lazy"
              className="size-full object-cover object-top"
            />
          </figure>
          <figure
            className="reveal absolute -right-3 -bottom-10 hidden w-[46%] border-[6px] border-paper shadow-2xl shadow-black/25 sm:block lg:-right-10"
            style={delay(150)}
          >
            <Ph
              src="img/r-aperto-sm.webp"
              alt="Ana Paula cumprimenta um cliente em frente ao painel com o logotipo da oficina"
              width={640}
              height={625}
              loading="lazy"
              className="aspect-square w-full object-cover object-top"
            />
          </figure>
          <p className="mt-4 text-sm text-ink/55 sm:mt-14 sm:max-w-[48%]">
            Ana Paula Rodrigues, fundadora, no atendimento aos clientes.
          </p>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <SectionHeading
            tone="light"
            index="01"
            label="Sobre a oficina"
            title={
              <>
                Seu caminhão tratado <span className="text-accent-deep">como patrimônio.</span>
              </>
            }
          />
          <div className="reveal mt-8 space-y-5 text-lg leading-relaxed text-ink/75" style={delay(120)}>
            <p>
              A Oficina Meu Mecânico é especializada em linha diesel e atende transportadoras, caminhoneiros
              autônomos, empresas de logística e indústria na Imbiribeira, em Recife. À frente da oficina desde
              2018, a fundadora <strong className="font-semibold text-ink">Ana Paula Rodrigues</strong> acompanha
              de perto cada atendimento.
            </p>
            <p>
              Atendimento humanizado aqui é chamar pelo nome, entender a urgência da sua entrega e explicar com
              transparência o que precisa ser feito. É a confiança que se constrói quando o cliente volta e indica
              a oficina para outro parceiro de estrada.
            </p>
          </div>

          <blockquote className="reveal mt-10 border-l-2 border-accent pl-6" style={delay(160)}>
            <p className="font-display text-[1.7rem] leading-tight font-semibold text-ink uppercase">
              “Mais do que consertar caminhões, nós cuidamos de pessoas.”
            </p>
            <footer className="mt-3 text-sm text-ink/60">Ana Paula Rodrigues, fundadora</footer>
          </blockquote>

          <ol className="mt-12 grid gap-px bg-ink/10 sm:grid-cols-2">
            {steps.map((s, i) => (
              <li key={s.title} className="reveal bg-paper py-6 sm:odd:pr-6 sm:even:pl-6" style={delay(i * 70)}>
                <div className="flex items-center gap-3">
                  <s.icon className="size-5 text-accent-deep" aria-hidden strokeWidth={1.75} />
                  <span className="font-display text-sm font-semibold tracking-[0.18em] text-ink/45 tabular-nums">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-xl font-bold tracking-wide uppercase">{s.title}</h3>
                <p className="mt-1.5 leading-relaxed text-ink/65">{s.text}</p>
              </li>
            ))}
          </ol>

          <div className="reveal mt-10 grid gap-6 border-t border-ink/12 pt-8 text-[0.95rem] leading-relaxed text-ink/70 sm:grid-cols-2">
            <p>
              <strong className="block font-display text-base tracking-wide text-ink uppercase">Qualificação contínua</strong>
              A equipe participa de programas de gestão e qualificação do setor de reparação automotiva.
            </p>
            <p>
              <strong className="block font-display text-base tracking-wide text-ink uppercase">Perto da comunidade</strong>
              A Festa Solidária das Crianças da Imbiribeira, organizada pela oficina, alcançou quase 300 crianças.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
