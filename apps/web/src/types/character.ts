export interface Stat {
  id: string
  name: string
  value: number
  maxValue?: number
}

export interface CharacterInfo {
  id: string
  label: string
  value: string
}

export interface Item {
  id: string
  name: string
  quantity: number
  description: string
  detailedDescription?: string
}

export type AbilityCategory = 'spell' | 'skill' | 'technique'

export interface Ability {
  id: string
  name: string
  category: AbilityCategory
  cost?: string
  description: string
  detailedDescription?: string
}

export interface Character {
  id: string
  name: string
  avatarUrl?: string
  isPlayer: boolean
  stats: Stat[]
  info?: CharacterInfo[]
  inventory?: Item[]
  abilities?: Ability[]
  biography?: string
}
