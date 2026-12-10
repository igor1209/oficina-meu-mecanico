import { Ph } from './Placeholder'
import { useEffect, useRef, useState } from 'react'
import { Clock, MapPin, Menu, Phone, X } from 'lucide-react'
import { contact, nav } from '../data/site'
import { waLink } from '../lib/whatsapp'
import { InstagramIcon, WhatsAppIcon } from './BrandIcons'

export function Logo({ className = 'h-10' }: { className?: string }) {
  return (
    <Ph
      src="img/logo.webp"
      alt="Oficina Meu Mecânico – especializada em diesel"
      width={600}
      height={266}
      className={`${className} w-auto`}
    />
  )
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('inicio')
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Marca o item do menu da seção visível
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    nav.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const solid = scrolled || open

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Barra utilitária */}
      <div
        className={`hidden overflow-hidden border-b border-white/5 bg-ink text-[0.8rem] text-mist transition-[max-height] duration-300 lg:block ${scrolled ? 'max-h-0' : 'max-h-10'}`}
      >
        <div className="container-x flex h-9 items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <MapPin className="size-3.5 text-accent" aria-hidden />
              {contact.street} – {contact.district}, {contact.city}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="size-3.5 text-accent" aria-hidden />
              Seg–sex 8h às 17h30 · Sáb 8h às 12h
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a href={`tel:+${contact.phone}`} className="flex items-center gap-1.5 hover:text-white">
              <Phone className="size-3.5" aria-hidden /> {contact.phoneLabel}
            </a>
            <a href={waLink()} target="_blank" rel="noopener" className="flex items-center gap-1.5 hover:text-white">
              <WhatsAppIcon className="size-3.5" /> {contact.whatsappLabel}
            </a>
            <a href={contact.instagram} target="_blank" rel="noopener" aria-label="Instagram da oficina" className="hover:text-white">
              <InstagramIcon className="size-4" />
            </a>
          </div>
        </div>
      </div>

      <div
        className={`transition-colors duration-300 ${solid ? 'border-b border-white/8 bg-ink/92 backdrop-blur-md' : 'bg-gradient-to-b from-black/70 to-transparent'}`}
      >
        <div className="container-x flex h-[4.5rem] items-center justify-between gap-6 lg:h-20">
          <a href="#inicio" className="shrink-0" aria-label="Oficina Meu Mecânico – início" onClick={() => setOpen(false)}>
            <Logo className="h-9 lg:h-11" />
          </a>

          <nav aria-label="Principal" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={active === item.id ? 'true' : undefined}
                    className={`relative px-3.5 py-2 font-display text-[0.98rem] font-semibold tracking-[0.08em] uppercase transition-colors hover:text-white ${active === item.id ? 'text-white' : 'text-mist'}`}
                  >
                    {item.label}
                    <span
                      className={`absolute inset-x-3.5 -bottom-0.5 h-0.5 origin-left bg-accent transition-transform duration-300 ${active === item.id ? 'scale-x-100' : 'scale-x-0'}`}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a href={waLink()} target="_blank" rel="noopener" className="btn btn-accent hidden sm:inline-flex">
              <WhatsAppIcon className="size-[1.1rem]" />
              Solicitar orçamento
            </a>
            <button
              ref={toggleRef}
              type="button"
              className="grid size-12 place-items-center text-white lg:hidden"
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? 'Fechar menu' : 'Abrir menu'}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-7" /> : <Menu className="size-7" />}
            </button>
          </div>
        </div>
      </div>

      {/* Menu mobile */}
      <div
        id="menu-mobile"
        className={`fixed inset-x-0 top-[4.5rem] bottom-0 bg-ink transition-[opacity,visibility] duration-300 lg:hidden ${open ? 'visible opacity-100' : 'invisible opacity-0'}`}
      >
        <nav aria-label="Menu" className="container-x flex h-full flex-col overflow-y-auto pt-6 pb-8">
          <ul className="border-t border-white/10">
            {nav.map((item, i) => (
              <li key={item.id} className="border-b border-white/10">
                <a
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-4 py-4 font-display text-3xl font-semibold tracking-wide text-white uppercase"
                >
                  <span className="text-sm text-accent tabular-nums">0{i + 1}</span>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-auto space-y-3 pt-8">
            <a href={waLink()} target="_blank" rel="noopener" className="btn btn-accent w-full">
              <WhatsAppIcon /> Solicitar orçamento
            </a>
            <a href={`tel:+${contact.phone}`} className="btn btn-ghost w-full">
              <Phone className="size-5" /> Ligar {contact.phoneLabel}
            </a>
            <p className="pt-2 text-center text-sm text-steel">
              {contact.street} – {contact.district}, {contact.city}
            </p>
          </div>
        </nav>
      </div>
    </header>
  )
}
