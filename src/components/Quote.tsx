import { useState, type FormEvent } from 'react'
import { ArrowRight, ChevronDown, Phone } from 'lucide-react'
import { contact, services } from '../data/site'
import { delay } from '../lib/delay'
import { waLink } from '../lib/whatsapp'
import { WhatsAppIcon } from './BrandIcons'

const field =
  'mt-2 block min-h-12 w-full border border-white/15 bg-ink px-4 text-white placeholder:text-white/35 transition-colors focus:border-accent focus:outline-none aria-[invalid=true]:border-red-400'
const label = 'font-display text-sm font-semibold tracking-[0.12em] text-mist uppercase'

export default function Quote() {
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = (data: FormData) => {
    const e: Record<string, string> = {}
    if (!String(data.get('nome') ?? '').trim()) e.nome = 'Informe seu nome.'
    if (!data.get('servico')) e.servico = 'Escolha um serviço.'
    return e
  }

  const onSubmit = (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault()
    const data = new FormData(ev.currentTarget)
    const e = validate(data)
    setErrors(e)
    if (Object.keys(e).length) {
      ev.currentTarget.querySelector<HTMLElement>(`[name="${Object.keys(e)[0]}"]`)?.focus()
      return
    }
    const get = (k: string) => String(data.get(k) ?? '').trim()
    const lines = [
      'Olá! Conheci a Oficina Meu Mecânico pelo site e gostaria de solicitar um orçamento.',
      '',
      `*Nome:* ${get('nome')}`,
      `*Serviço:* ${get('servico')}`,
      get('veiculo') && `*Veículo:* ${get('veiculo')}`,
      get('mensagem') && `*Detalhes:* ${get('mensagem')}`,
    ].filter(Boolean)
    window.open(waLink(lines.join('\n')), '_blank', 'noopener')
  }

  const clear = (name: string) =>
    errors[name] && setErrors((e) => Object.fromEntries(Object.entries(e).filter(([k]) => k !== name)))

  return (
    <section id="orcamento" className="relative overflow-hidden bg-accent py-24 text-ink lg:py-32">
      {/* Traço gráfico discreto em diagonal, inspirado no logotipo */}
      <div aria-hidden className="pointer-events-none absolute -top-1/2 -right-40 h-[200%] w-[38rem] rotate-[18deg] bg-black/[0.04]" />
      <div className="container-x relative grid gap-14 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <p className="eyebrow reveal flex items-center gap-3 text-ink/70">
            <span className="h-px w-10 bg-ink/50" /> Orçamento
          </p>
          <h2 className="display reveal mt-5 text-[clamp(2.8rem,7vw,5.6rem)]" style={delay(60)}>
            Seu veículo precisa de atenção?
          </h2>
          <p className="reveal mt-6 max-w-xl text-xl leading-relaxed text-ink/80" style={delay(120)}>
            Conte com uma equipe especializada para avaliar sua necessidade e encontrar a melhor solução.
          </p>
          <div className="reveal mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap" style={delay(180)}>
            <a href={waLink()} target="_blank" rel="noopener" className="btn btn-dark min-h-14 px-4 text-[0.92rem] sm:px-7 sm:text-[1.08rem]">
              <WhatsAppIcon className="size-5 text-accent" />
              Solicitar orçamento pelo WhatsApp
            </a>
            <a href={`tel:+${contact.phone}`} className="btn min-h-14 border border-ink/30 hover:border-ink hover:bg-ink hover:text-white">
              <Phone className="size-5" /> {contact.phoneLabel}
            </a>
          </div>
          <p className="reveal mt-6 text-sm text-ink/65">
            WhatsApp {contact.whatsappLabel} · Seg–sex 8h às 17h30 · Sáb 8h às 12h
          </p>
        </div>

        <form
          noValidate
          onSubmit={onSubmit}
          className="reveal bg-ink p-7 text-white shadow-2xl shadow-black/30 sm:p-10 lg:col-span-5 lg:col-start-8"
          style={delay(120)}
          aria-labelledby="form-title"
        >
          <h3 id="form-title" className="font-display text-2xl font-bold tracking-wide uppercase">
            Monte seu pedido
          </h3>
          <p className="mt-1.5 text-sm text-steel">Preencha e envie direto para o WhatsApp da oficina.</p>

          <div className="mt-7 space-y-5">
            <label className="block">
              <span className={label}>Nome *</span>
              <input
                name="nome"
                autoComplete="name"
                className={field}
                aria-invalid={!!errors.nome}
                aria-describedby={errors.nome ? 'err-nome' : undefined}
                onInput={() => clear('nome')}
              />
              {errors.nome && <span id="err-nome" className="mt-1.5 block text-sm text-red-300">{errors.nome}</span>}
            </label>
            <label className="block">
              <span className={label}>Serviço *</span>
              <span className="relative block">
              <select
                name="servico"
                defaultValue=""
                className={`${field} appearance-none pr-10`}
                aria-invalid={!!errors.servico}
                aria-describedby={errors.servico ? 'err-servico' : undefined}
                onChange={() => clear('servico')}
              >
                <option value="" disabled>
                  Selecione
                </option>
                {services.map((s) => (
                  <option key={s.id}>{s.title}</option>
                ))}
                <option>Outro / não sei informar</option>
              </select>
              <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 mt-1 size-5 -translate-y-1/2 text-accent" aria-hidden />
              </span>
              {errors.servico && <span id="err-servico" className="mt-1.5 block text-sm text-red-300">{errors.servico}</span>}
            </label>
            <label className="block">
              <span className={label}>Veículo</span>
              <input name="veiculo" className={field} />
              <span className="mt-1.5 block text-xs text-steel">Marca, modelo e ano. Ex.: caminhão toco 2015</span>
            </label>
            <label className="block">
              <span className={label}>O que está acontecendo?</span>
              <textarea name="mensagem" rows={3} className={`${field} py-3`} />
            </label>
          </div>

          <button type="submit" className="btn btn-accent mt-8 w-full">
            Enviar pelo WhatsApp <ArrowRight className="size-[1.1rem]" />
          </button>
        </form>
      </div>
    </section>
  )
}
