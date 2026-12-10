import { Clock, MapPin, Navigation, Phone } from 'lucide-react'
import { contact, nav, services } from '../data/site'
import { delay } from '../lib/delay'
import { waLink } from '../lib/whatsapp'
import { SectionHeading } from './About'
import { InstagramIcon, WhatsAppIcon } from './BrandIcons'
import { Logo } from './Header'

export default function Contact() {
  const rows = [
    { icon: MapPin, label: 'Endereço', value: `${contact.street} – ${contact.district}`, sub: `${contact.city} · CEP ${contact.cep}`, href: contact.mapsUrl },
    { icon: WhatsAppIcon, label: 'WhatsApp', value: contact.whatsappLabel, sub: 'Orçamentos e socorro', href: waLink() },
    { icon: Phone, label: 'Telefone', value: contact.phoneLabel, sub: 'Horário comercial', href: `tel:+${contact.phone}` },
    { icon: InstagramIcon, label: 'Instagram', value: contact.instagramHandle, sub: 'Dia a dia da oficina', href: contact.instagram },
  ]
  return (
    <section id="contato" className="bg-paper py-24 text-ink lg:py-36">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading
            tone="light"
            index="06"
            label="Localização e contato"
            title={
              <>
                Na Imbiribeira, <span className="text-accent-deep">perto de quem roda.</span>
              </>
            }
          />
          <ul className="mt-10 border-t border-ink/12">
            {rows.map((r, i) => (
              <li key={r.label} className="reveal border-b border-ink/12" style={delay(i * 60)}>
                <a
                  href={r.href}
                  target={r.href.startsWith('tel') ? undefined : '_blank'}
                  rel="noopener"
                  className="group flex items-center gap-5 py-5"
                >
                  <span className="grid size-12 shrink-0 place-items-center bg-ink text-accent transition-colors group-hover:bg-accent group-hover:text-ink">
                    <r.icon className="size-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-xs font-semibold tracking-[0.18em] text-ink/50 uppercase">{r.label}</span>
                    <span className="block font-display text-xl font-bold tracking-wide uppercase">{r.value}</span>
                    <span className="block text-sm text-ink/60">{r.sub}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="reveal mt-8 flex gap-4">
            <Clock className="mt-1 size-5 shrink-0 text-accent-deep" aria-hidden />
            <dl className="grid flex-1 grid-cols-[auto_1fr] gap-x-6 gap-y-1.5">
              {contact.hours.map((h) => (
                <div key={h.days} className="contents">
                  <dt className="text-ink/60">{h.days}</dt>
                  <dd className="font-semibold">{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>
          <p className="mt-2 pl-9 text-xs text-ink/45">Horário conforme o perfil da oficina no Google.</p>
        </div>

        <div className="reveal flex flex-col lg:col-span-7" style={delay(120)}>
          <div className="relative min-h-[360px] flex-1 overflow-hidden bg-mist lg:min-h-[520px]">
            <iframe
              title="Mapa: Oficina Meu Mecânico, Av. Mônaco, 370 – Imbiribeira, Recife"
              src={contact.mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 size-full border-0 grayscale-[0.35]"
            />
          </div>
          <div className="flex flex-col gap-3 bg-ink p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <p className="text-white">
              <span className="block font-display text-lg font-bold tracking-wide uppercase">{contact.street}</span>
              <span className="text-sm text-steel">{contact.district}, {contact.city}</span>
            </p>
            <a href={contact.routeUrl} target="_blank" rel="noopener" className="btn btn-accent">
              <Navigation className="size-[1.1rem]" /> Traçar rota no Google Maps
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="bg-ink pt-20 pb-28 text-mist sm:pb-10">
      <div className="container-x">
        <div className="grid gap-12 border-b border-white/10 pb-14 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo className="h-14" />
            <p className="mt-6 max-w-sm leading-relaxed text-steel">
              Oficina especializada em linha diesel na Imbiribeira, Recife. Seu caminhão tratado como patrimônio, com
              atendimento humano de perto.
            </p>
            <div className="mt-6 flex gap-2">
              <a href={contact.instagram} target="_blank" rel="noopener" aria-label="Instagram" className="grid size-11 place-items-center border border-white/15 text-white transition-colors hover:border-accent hover:bg-accent hover:text-ink">
                <InstagramIcon />
              </a>
              <a href={waLink()} target="_blank" rel="noopener" aria-label="WhatsApp" className="grid size-11 place-items-center border border-white/15 text-white transition-colors hover:border-accent hover:bg-accent hover:text-ink">
                <WhatsAppIcon />
              </a>
            </div>
          </div>

          <nav aria-label="Rodapé" className="lg:col-span-2">
            <h3 className="eyebrow text-white">Navegação</h3>
            <ul className="mt-5 space-y-2.5">
              {nav.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} className="hover:text-accent">{n.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h3 className="eyebrow text-white">Serviços</h3>
            <ul className="mt-5 space-y-2.5">
              {services.map((s) => (
                <li key={s.id}>
                  <a href={`#servico-${s.id}`} className="hover:text-accent">{s.title}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="eyebrow text-white">Contato</h3>
            <address className="mt-5 space-y-2.5 not-italic">
              <a href={contact.mapsUrl} target="_blank" rel="noopener" className="block hover:text-accent">
                {contact.street} – {contact.district}
                <br />
                {contact.city} · {contact.cep}
              </a>
              <a href={waLink()} target="_blank" rel="noopener" className="block hover:text-accent">WhatsApp {contact.whatsappLabel}</a>
              <a href={`tel:+${contact.phone}`} className="block hover:text-accent">Telefone {contact.phoneLabel}</a>
              <span className="block text-steel">Seg–sex 8h às 17h30 · Sáb 8h às 12h</span>
            </address>
          </div>
        </div>
        <div className="flex flex-col gap-3 pt-8 text-sm text-steel md:flex-row md:justify-between">
          <p>© {year} Oficina Meu Mecânico. Todos os direitos reservados.</p>
          <p>Imagens marcadas como ilustrativas não retratam a oficina.</p>
        </div>
      </div>
    </footer>
  )
}

export function WhatsAppFloat() {
  return (
    <a
      href={waLink()}
      target="_blank"
      rel="noopener"
      aria-label="Falar com a oficina no WhatsApp"
      className="fixed right-4 bottom-4 z-40 flex items-center gap-2.5 rounded-full bg-[#25d366] py-3.5 pr-5 pl-4 font-display font-semibold tracking-wide text-white uppercase shadow-lg shadow-black/40 transition-transform hover:-translate-y-0.5 sm:right-6 sm:bottom-6"
    >
      <WhatsAppIcon className="size-6" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  )
}
