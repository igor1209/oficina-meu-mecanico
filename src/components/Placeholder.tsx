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
  const ratio = width && height ? { aspectRatio: `${width} / ${height}` } : {}
  return (
    <div
      role="img"
      aria-label={alt || 'Imagem'}
      className={`relative grid place-items-center overflow-hidden bg-carbon ${className}`}
      style={{ ...ratio, ...style, minHeight: ratio.aspectRatio ? undefined : 180 }}
    >
      <HelpCircle className="size-12 text-white/30" strokeWidth={1.25} aria-hidden />
    </div>
  )
}
