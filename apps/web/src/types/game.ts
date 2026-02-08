import type { Character } from './character'

export type MessageSender = 'player' | 'character' | 'storyteller'

export interface Message {
  id: string
  senderId: string
  senderName: string
  senderType: MessageSender
  content: string
  timestamp: number
}

export interface Location {
  id: string
  name: string
  description?: string
}

export interface GameState {
  currentLocation: Location | null
  messages: Message[]
  characters: Character[]
}
