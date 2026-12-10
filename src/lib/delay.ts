import type { CSSProperties } from 'react'

// Atraso escalonado para .reveal
export const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties
