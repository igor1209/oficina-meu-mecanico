import { Ph } from './Placeholder'
import { ArrowRight } from 'lucide-react'
import { delay } from '../lib/delay'
import { waLink } from '../lib/whatsapp'
import { SectionHeading } from './About'
import { WhatsAppIcon } from './BrandIcons'

const tiles = [
  { src: 'r-bancadas-bicos', alt: 'Bancadas de teste e calibração de bicos injetores', caption: 'Bancadas de teste de bicos', cls: 'col-span-2 lg:col-span-2', pos: 'object-center' },
  { src: 'r-bancada-eletronica', alt: 'Técnico trabalhando na bancada de eletrônica', caption: 'Bancada de eletrônica', cls: 'row-span-2', pos: 'object-center' },
  { src: 'r-rampa', alt: 'Caminhão baú posicionado na rampa de inspeção', caption: 'Rampa de inspeção', cls: 'row-span-2', pos: 'object-bottom' },
  { src: 'r-recepcao', alt: 'Recepção, estoque e financeiro da oficina', caption: 'Recepção, estoque e financeiro', cls: 'col-span-2 lg:col-span-2', pos: 'object-left' },
  { src: 'r-motor_real', alt: 'Motor diesel em manutenção com a cabine do caminhão basculada', caption: 'Área de manutenção', cls: 'col-span-2 lg:col-span-2', pos: 'object-[center_80%]' },
  { src: 'r-sala-espera', alt: 'Entrada da sala de espera para clientes', caption: 'Sala de espera', cls: '', pos: 'object-center' },
  { src: 'r-basculante', alt: 'Caminhão basculante atendido na oficina', caption: 'Veículos atendidos', cls: '', pos: 'object-center' },
]

const features = [
  'Bancadas de teste e calibração de bicos injetores',
  'Equipamento para diagnóstico de ARLA 32 e sonda de NOx',
  'Bancada dedicada à eletrônica',
  'Pátio amplo, coberto e com segurança',
  'Lava jato próprio para caminhões',
  'Recepção e sala de espera para o cliente',
]

export default function Structure() {
  return (
    <section id="estrutura" className="bg-paper py-24 text-ink lg:py-36">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-12">
          <SectionHeading
            tone="light"
            className="lg:col-span-7"
            index="03"
            label="Estrutura e equipamentos"
            title={
              <>
                Estrutura própria para <span className="text-accent-deep">linha pesada.</span>
              </>
            }
            intro="Equipamentos de teste, bancadas técnicas e um espaço organizado para receber o caminhão e quem depende dele."
          />
          <ul className="reveal self-end border-t border-ink/15 lg:col-span-4 lg:col-start-9" style={delay(120)}>
            {features.map((f) => (
              <li key={f} className="flex items-center gap-3 border-b border-ink/15 py-3 text-[0.98rem]">
                <span className="size-1.5 shrink-0 bg-accent-deep" aria-hidden />
                {f}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-14 grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[220px] lg:auto-rows-[250px] lg:grid-cols-4 lg:gap-4">
          {tiles.map((t, i) => (
            <figure key={t.src} className={`reveal group relative overflow-hidden bg-ink ${t.cls}`} style={delay((i % 4) * 60)}>
              <Ph
                src={`img/${t.src}.webp`}
                srcSet={`img/${t.src}-sm.webp 640w, /img/${t.src}.webp 1400w`}
                sizes="(min-width: 1024px) 45vw, 92vw"
                alt={t.alt}
                loading="lazy"
                className={`size-full object-cover ${t.pos} transition-transform duration-700 ease-(--ease-out-quart) group-hover:scale-[1.03]`}
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4 pt-10 font-display text-sm font-semibold tracking-[0.1em] text-white uppercase sm:text-base">
                {t.caption}
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-4 text-sm text-ink/55">Fotografias reais da oficina, publicadas no Instagram e no perfil do Google.</p>

        {/* Peças e fluidos — sem catálogo: apenas o que há evidência pública */}
        <div id="pecas" className="reveal mt-20 grid overflow-hidden bg-ink text-white lg:mt-28 lg:grid-cols-2">
          <div className="relative min-h-64 lg:min-h-full">
            <Ph
              src="img/r-balcao-estoque.webp"
              srcSet="img/r-balcao-estoque-sm.webp 640w, /img/r-balcao-estoque.webp 1280w"
              sizes="(min-width: 1024px) 50vw, 100vw"
              alt="Prateleiras com óleos, lubrificantes e aditivos no balcão da oficina"
              loading="lazy"
              className="absolute inset-0 size-full object-cover"
            />
          </div>
          <div className="p-8 sm:p-12 lg:p-16">
            <p className="eyebrow text-accent">Peças e fluidos</p>
            <h3 className="display mt-4 text-[clamp(2rem,4vw,3rem)]">O aditivo certo para cada motor.</h3>
            <p className="mt-5 text-lg leading-relaxed text-mist">
              Usar o produto errado pode gerar desgaste prematuro, consumo excessivo e risco de falhas. A oficina
              trabalha com aditivos de qualidade indicados para cada veículo e mantém lubrificantes e itens de
              reposição no balcão.
            </p>
            <ul className="mt-7 flex flex-wrap gap-2">
              {['Aditivos de arrefecimento', 'Óleos e lubrificantes', 'Filtros', 'Peças sob consulta'].map((c) => (
                <li key={c} className="border border-white/15 px-3 py-1.5 font-display text-sm font-semibold tracking-[0.08em] text-white/85 uppercase">
                  {c}
                </li>
              ))}
            </ul>
            <a
              href={waLink('Olá! Conheci a Oficina Meu Mecânico pelo site e gostaria de consultar a disponibilidade de uma peça/produto.')}
              target="_blank"
              rel="noopener"
              className="btn btn-accent mt-9"
            >
              <WhatsAppIcon className="size-[1.1rem]" /> Consultar disponibilidade <ArrowRight className="size-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
