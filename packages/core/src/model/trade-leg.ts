import type { Movement } from './types.js'

export interface TradeLeg {
  readonly tradeId: string
  readonly side: 'sold' | 'bought' | 'paid' | 'received'
}

export function tradeLeg(movement: Pick<Movement, 'source' | 'externalId'>): TradeLeg | null {
  if (!movement.source.startsWith('horizon') || movement.externalId === null) return null
  const match = /:(sold|bought|paid|received)$/.exec(movement.externalId)
  if (match === null) return null
  return {
    tradeId: movement.externalId.slice(0, -match[0].length),
    side: match[1] as TradeLeg['side'],
  }
}
