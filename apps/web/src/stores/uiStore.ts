import { create } from 'zustand'

export type TabId = 'adventure' | 'database' | 'character'
export type CharacterTabId = 'character' | 'inventory' | 'spells' | 'skills' | 'techniques' | 'biography'
export type PlayerDrawerTab = 'inventory' | 'spells' | 'actions'
export type TemplateModalMode = 'create' | 'edit' | null
export type DatabaseSubTab = 'templates' | 'entities'
export type EntityModalMode = 'create' | 'edit' | 'view' | null

interface UIState {
  activeTab: TabId
  isCharacterDrawerOpen: boolean
  isPlayerDrawerOpen: boolean
  playerDrawerTab: PlayerDrawerTab
  isDatabaseModalOpen: boolean
  isTemplateModalOpen: boolean
  characterTab: CharacterTabId
  isReferenceBookModalOpen: boolean
  templateModalMode: TemplateModalMode
  databaseSubTab: DatabaseSubTab
  isEntityModalOpen: boolean
  entityModalMode: EntityModalMode
  setActiveTab: (tab: TabId) => void
  setCharacterTab: (tab: CharacterTabId) => void
  setCharacterDrawerOpen: (open: boolean) => void
  toggleCharacterDrawer: () => void
  setPlayerDrawerOpen: (open: boolean) => void
  setPlayerDrawerTab: (tab: PlayerDrawerTab) => void
  setDatabaseModalOpen: (open: boolean) => void
  setTemplateModalOpen: (open: boolean, mode?: TemplateModalMode) => void
  setReferenceBookModalOpen: (open: boolean) => void
  setDatabaseSubTab: (tab: DatabaseSubTab) => void
  setEntityModalOpen: (open: boolean, mode?: EntityModalMode) => void
}

export const useUIStore = create<UIState>((set) => ({
  activeTab: 'adventure',
  isCharacterDrawerOpen: false,
  isPlayerDrawerOpen: false,
  playerDrawerTab: 'actions',
  isDatabaseModalOpen: false,
  isTemplateModalOpen: false,
  characterTab: 'character',
  isReferenceBookModalOpen: false,
  templateModalMode: null,
  databaseSubTab: 'templates',
  isEntityModalOpen: false,
  entityModalMode: null,
  setActiveTab: (tab) => set({ activeTab: tab }),
  setCharacterTab: (tab) => set({ characterTab: tab }),
  setCharacterDrawerOpen: (open) => set({ isCharacterDrawerOpen: open }),
  toggleCharacterDrawer: () => set((state) => ({ isCharacterDrawerOpen: !state.isCharacterDrawerOpen })),
  setPlayerDrawerOpen: (open) => set({ isPlayerDrawerOpen: open }),
  setPlayerDrawerTab: (tab) => set({ playerDrawerTab: tab }),
  setDatabaseModalOpen: (open) => set({ isDatabaseModalOpen: open }),
  setTemplateModalOpen: (open, mode = null) => set({ isTemplateModalOpen: open, templateModalMode: mode }),
  setReferenceBookModalOpen: (open) => set({ isReferenceBookModalOpen: open }),
  setDatabaseSubTab: (tab) => set({ databaseSubTab: tab }),
  setEntityModalOpen: (open, mode = null) => set({ isEntityModalOpen: open, entityModalMode: mode }),
}))
