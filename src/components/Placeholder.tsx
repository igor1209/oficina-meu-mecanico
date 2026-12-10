import type { CSSProperties } from 'react'
import { HelpCircle } from 'lucide-react'

// Substitui <img>: bloco escuro com ícone de interrogação, mesmo tamanho/classes da imagem.
export function Ph({
  className = '',
  alt,
  style,
  width,
  height,
}: {
  className?: string
  alt?: string
  style?: CSSProperties
  width?: number
  height?: number
  [key: string]: unknown
}) {
  // Quem já tem altura definida pelo pai (size-full/h-full) não recebe aspect-ratio:
  // no Safari do iOS a combinação alarga a coluna e corta o texto ao lado.
  const fills = /\b(size-full|h-full)\b/.test(className)
  const ratio = width && height && !fills ? { aspectRatio: `${width} / ${height}` } : {}
  return (
    <div
      role="img"
      aria-label={alt || 'Imagem'}
      className={`relative grid w-full min-w-0 max-w-full place-items-center overflow-hidden bg-carbon ${className}`}
      style={{ ...ratio, ...style, minHeight: ratio.aspectRatio || fills ? undefined : 180 }}
    >
      <HelpCircle className="size-12 text-white/30" strokeWidth={1.25} aria-hidden />
    </div>
  )
}
