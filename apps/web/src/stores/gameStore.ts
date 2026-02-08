import { create } from 'zustand'
import type { Location, Message, Character } from '@/types'

interface GameState {
  currentLocation: Location | null
  messages: Message[]
  characters: Character[]
  setLocation: (location: Location) => void
  addMessage: (message: Message) => void
  setCharacters: (characters: Character[]) => void
  addCharacter: (character: Character) => void
  updateCharacter: (id: string, updates: Partial<Character>) => void
}

// Mock data for initial development
const mockLocation: Location = {
  id: '1',
  name: 'The Dusty Tavern',
  description: 'A dimly lit tavern filled with mysterious travelers',
}

const mockCharacters: Character[] = [
  {
    id: 'player-1',
    name: 'Aldric the Bold',
    isPlayer: true,
    info: [
      { id: 'race', label: 'Race', value: 'Human' },
      { id: 'class', label: 'Class', value: 'Warrior' },
      { id: 'level', label: 'Level', value: '5' },
    ],
    stats: [
      { id: 'hp', name: 'HP', value: 45, maxValue: 50 },
      { id: 'mp', name: 'MP', value: 20, maxValue: 30 },
      { id: 'str', name: 'STR', value: 16 },
      { id: 'dex', name: 'DEX', value: 12 },
      { id: 'int', name: 'INT', value: 10 },
    ],
    inventory: [
      {
        id: 'item-1',
        name: 'Iron Sword',
        quantity: 1,
        description: 'A sturdy blade forged by the village blacksmith.',
        detailedDescription: 'A sturdy blade forged by the village blacksmith. Deals 1d8+STR slashing damage. Reliable and well-balanced, favored by soldiers and adventurers alike.',
      },
      {
        id: 'item-2',
        name: 'Health Potion',
        quantity: 3,
        description: 'Restores a small amount of health when consumed.',
        detailedDescription: 'A crimson liquid swirling inside a glass vial. Restores 2d4+2 HP when consumed. Has a faintly sweet, herbal taste.',
      },
      {
        id: 'item-3',
        name: 'Leather Armor',
        quantity: 1,
        description: 'Light armor offering basic protection.',
        detailedDescription: 'Light armor crafted from tanned hide. Provides +2 AC without restricting movement. Shows signs of wear from many travels.',
      },
      {
        id: 'item-4',
        name: 'Scroll of Fireball',
        quantity: 1,
        description: 'A magical scroll containing a powerful fire spell.',
        detailedDescription: 'A rolled parchment inscribed with arcane runes that glow faintly orange. When read aloud, unleashes a fireball dealing 8d6 fire damage in a 20-foot radius. Single use.',
      },
      {
        id: 'item-5',
        name: 'Gold Coins',
        quantity: 47,
        description: 'Standard currency of the realm.',
      },
    ],
    abilities: [
      {
        id: 'ability-1',
        name: 'Fireball',
        category: 'spell',
        cost: '8 MP',
        description: 'Hurls a ball of fire at enemies in a wide area.',
        detailedDescription: 'Hurls a ball of fire that explodes on impact, dealing 8d6 fire damage to all creatures in a 20-foot radius. Dexterity save for half damage. Ignites flammable objects in the area.',
      },
      {
        id: 'ability-2',
        name: 'Healing Light',
        category: 'spell',
        cost: '5 MP',
        description: 'Restores health to a single ally.',
        detailedDescription: 'Channels divine energy to mend wounds, restoring 2d8+3 HP to one creature you touch. The warm light also cures minor ailments and stabilizes the dying.',
      },
      {
        id: 'ability-3',
        name: 'Stealth',
        category: 'skill',
        description: 'Move silently and avoid detection.',
        detailedDescription: 'Trained ability to move without making sound. Roll DEX + proficiency bonus against observers\' Perception. On success, you are hidden and gain advantage on your next attack.',
      },
      {
        id: 'ability-4',
        name: 'Lockpicking',
        category: 'skill',
        description: 'Open locks without a key using thieves\' tools.',
        detailedDescription: 'Using a set of thieves\' tools, attempt to open a mechanical lock. Roll DEX + proficiency bonus against the lock\'s DC. Failure by 5 or more breaks a pick.',
      },
      {
        id: 'ability-5',
        name: 'Power Strike',
        category: 'technique',
        cost: '1 action',
        description: 'A devastating melee attack that deals extra damage.',
        detailedDescription: 'Channel all your strength into a single powerful blow. Deals weapon damage + 2d6 bonus damage. If the target is Large or smaller, it must make a STR save or be knocked prone.',
      },
    ],
    biography: 'Born in the village of Ashford, Aldric took up the sword after bandits raided his home. He trained under the retired knight Sir Brennan for three years before setting out to make his name as an adventurer. Known for his stubborn courage and unwavering loyalty to his companions.',
  },
  {
    id: 'npc-1',
    name: 'Mysterious Stranger',
    isPlayer: false,
    stats: [
      { id: 'hp', name: 'HP', value: 30, maxValue: 30 },
      { id: 'str', name: 'STR', value: 14 },
      { id: 'dex', name: 'DEX', value: 18 },
    ],
  },
  {
    id: 'npc-2',
    name: 'Bartender Grim',
    isPlayer: false,
    stats: [
      { id: 'hp', name: 'HP', value: 25, maxValue: 25 },
      { id: 'str', name: 'STR', value: 12 },
      { id: 'cha', name: 'CHA', value: 15 },
    ],
  },
]

const mockMessages: Message[] = [
  {
    id: '1',
    senderId: 'storyteller',
    senderName: 'Storyteller',
    senderType: 'storyteller',
    content: 'You enter the dimly lit tavern. The smell of ale and smoke fills the air. A mysterious figure sits alone in the corner, their face hidden beneath a hood.',
    timestamp: Date.now() - 60000,
  },
  {
    id: '2',
    senderId: 'npc-2',
    senderName: 'Bartender Grim',
    senderType: 'character',
    content: 'Welcome, traveler. What brings you to these parts?',
    timestamp: Date.now() - 30000,
  },
]

export const useGameStore = create<GameState>((set) => ({
  currentLocation: mockLocation,
  messages: mockMessages,
  characters: mockCharacters,
  setLocation: (location) => set({ currentLocation: location }),
  addMessage: (message) => set((state) => ({ messages: [...state.messages, message] })),
  setCharacters: (characters) => set({ characters }),
  addCharacter: (character) => set((state) => ({ characters: [...state.characters, character] })),
  updateCharacter: (id, updates) => set((state) => ({
    characters: state.characters.map((c) => c.id === id ? { ...c, ...updates } : c),
  })),
}))
