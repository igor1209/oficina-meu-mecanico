import { Ph } from './Placeholder'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import { contact, gallery, type Photo } from '../data/site'
import { SectionHeading } from './About'
import { InstagramIcon } from './BrandIcons'

const filters: { id: 'todos' | Photo['group']; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'oficina', label: 'Oficina e veículos' },
  { id: 'servicos', label: 'Serviços' },
  { id: 'equipe', label: 'Equipe' },
]

export default function Gallery() {
  const [filter, setFilter] = useState<(typeof filters)[number]['id']>('todos')
  const [index, setIndex] = useState<number | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const touchX = useRef<number | null>(null)

  const items = filter === 'todos' ? gallery : gallery.filter((p) => p.group === filter)

  const open = (i: number) => {
    setIndex(i)
    dialogRef.current?.showModal()
  }
  const close = () => dialogRef.current?.close()
  const step = useCallback(
    (dir: 1 | -1) => setIndex((i) => (i === null ? i : (i + dir + items.length) % items.length)),
    [items.length],
  )

  useEffect(() => {
    const d = dialogRef.current
    if (!d) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    const onClose = () => setIndex(null)
    d.addEventListener('keydown', onKey)
    d.addEventListener('close', onClose)
    return () => {
      d.removeEventListener('keydown', onKey)
      d.removeEventListener('close', onClose)
    }
  }, [step])

  const current = index !== null ? items[index] : null

  return (
    <section id="galeria" className="bg-graphite py-24 lg:py-36">
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="05"
            label="Galeria"
            title={
              <>
                O dia a dia <span className="text-accent">da oficina.</span>
              </>
            }
            intro="Registros reais do trabalho, da estrutura e da equipe, publicados pela própria oficina."
          />
          <div role="group" aria-label="Filtrar fotos" className="reveal flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id)}
                className={`min-h-11 border px-4 font-display text-[0.92rem] font-semibold tracking-[0.08em] uppercase transition-colors ${filter === f.id ? 'border-accent bg-accent text-ink' : 'border-white/15 text-mist hover:border-white/40 hover:text-white'}`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <ul className="mt-12 columns-2 gap-3 md:columns-3 lg:gap-4 xl:columns-4">
          {items.map((p, i) => (
            <li key={p.src} className="mb-3 break-inside-avoid lg:mb-4">
              <button
                type="button"
                onClick={() => open(i)}
                className="group relative block w-full overflow-hidden bg-ink"
                aria-label={`Ampliar foto: ${p.alt}`}
              >
                <Ph
                  src={`img/${p.src}-sm.webp`}
                  alt={p.alt}
                  width={p.w}
                  height={p.h}
                  loading="lazy"
                  className="h-auto w-full transition-[transform,opacity] duration-700 ease-(--ease-out-quart) group-hover:scale-[1.04] group-hover:opacity-85"
                />
                <span className="absolute top-3 right-3 grid size-9 place-items-center bg-ink/70 text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Expand className="size-4" aria-hidden />
                </span>
              </button>
            </li>
          ))}
        </ul>

        <a
          href={contact.instagram}
          target="_blank"
          rel="noopener"
          className="btn btn-ghost reveal mt-10"
        >
          <InstagramIcon /> Ver mais no {contact.instagramHandle}
        </a>
      </div>

      <dialog
        ref={dialogRef}
        aria-label="Visualização ampliada"
        className="m-0 size-full max-h-none max-w-none bg-black p-0 text-white backdrop:bg-black/80"
        onClick={(e) => e.target === e.currentTarget && close()}
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return
          const dx = e.changedTouches[0].clientX - touchX.current
          if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1)
          touchX.current = null
        }}
      >
        {current && (
          <div className="flex size-full flex-col" onClick={(e) => e.target === e.currentTarget && close()}>
            <div className="flex items-center justify-between px-4 py-3 sm:px-6">
              <span className="font-display text-sm tracking-[0.15em] text-white/60 tabular-nums">
                {String(index! + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
              </span>
              <button type="button" onClick={close} className="grid size-12 place-items-center hover:text-accent" aria-label="Fechar">
                <X className="size-7" />
              </button>
            </div>
            <figure className="relative flex min-h-0 flex-1 items-center justify-center px-2 sm:px-20" onClick={(e) => e.target === e.currentTarget && close()}>
              <Ph
                key={current.src}
                src={`img/${current.src}.webp`}
                alt={current.alt}
                className="max-h-full max-w-full object-contain"
              />
              <button
                type="button"
                onClick={() => step(-1)}
                className="absolute left-2 hidden size-12 place-items-center bg-white/10 hover:bg-accent hover:text-ink sm:grid"
                aria-label="Foto anterior"
              >
                <ChevronLeft className="size-6" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                className="absolute right-2 hidden size-12 place-items-center bg-white/10 hover:bg-accent hover:text-ink sm:grid"
                aria-label="Próxima foto"
              >
                <ChevronRight className="size-6" />
              </button>
            </figure>
            <p className="px-4 py-4 text-center text-sm text-white/70 sm:px-6">{current.alt}</p>
            <div className="flex justify-center gap-3 pb-5 sm:hidden">
              <button type="button" onClick={() => step(-1)} className="grid size-12 place-items-center bg-white/10" aria-label="Foto anterior">
                <ChevronLeft className="size-6" />
              </button>
              <button type="button" onClick={() => step(1)} className="grid size-12 place-items-center bg-white/10" aria-label="Próxima foto">
                <ChevronRight className="size-6" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  )
}
