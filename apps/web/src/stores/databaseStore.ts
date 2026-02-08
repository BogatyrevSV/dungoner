import { create } from 'zustand'
import type { Database, Template, ReferenceBook, TemplateField, Entity, EntityFieldValue } from '@/types'
import { api } from '@/services/api'

interface DatabaseState {
  databases: Database[]
  templates: Template[]
  referenceBooks: ReferenceBook[]
  entities: Entity[]
  selectedDatabaseId: string | null
  selectedTemplateId: string | null
  selectedEntityId: string | null
  isLoading: boolean
  error: string | null

  // Database actions
  fetchDatabases: () => Promise<void>
  createDatabase: (name: string) => Promise<void>
  deleteDatabase: (id: string) => Promise<void>
  selectDatabase: (id: string) => void

  // Template actions
  fetchTemplates: (databaseId: string) => Promise<void>
  createTemplate: (databaseId: string, name: string) => Promise<void>
  updateTemplate: (id: string, updates: Partial<Template>) => Promise<void>
  deleteTemplate: (id: string) => Promise<void>
  selectTemplate: (id: string) => void

  // Reference book actions
  fetchReferenceBooks: (templateId: string) => Promise<void>
  createReferenceBook: (templateId: string, name: string, description: string) => Promise<void>
  updateReferenceBook: (id: string, updates: Partial<ReferenceBook>) => Promise<void>
  deleteReferenceBook: (id: string) => Promise<void>

  // Field actions
  addField: (templateId: string, field: TemplateField) => Promise<void>
  updateField: (templateId: string, fieldId: string, updates: Partial<TemplateField>) => Promise<void>
  removeField: (templateId: string, fieldId: string) => Promise<void>

  // Entity actions
  fetchEntities: (databaseId: string) => Promise<void>
  createEntity: (databaseId: string, data: { name: string; uid: string; tid: string; templateId: string; fieldValues: EntityFieldValue[] }) => Promise<void>
  updateEntity: (id: string, updates: Partial<Entity>) => Promise<void>
  deleteEntity: (id: string) => Promise<void>
  selectEntity: (id: string | null) => void

  // UI helpers
  clearError: () => void
}

export const useDatabaseStore = create<DatabaseState>((set) => ({
  databases: [],
  templates: [],
  referenceBooks: [],
  entities: [],
  selectedDatabaseId: null,
  selectedTemplateId: null,
  selectedEntityId: null,
  isLoading: false,
  error: null,

  fetchDatabases: async () => {
    set({ isLoading: true, error: null })
    try {
      const databases = await api.databases.getAll()
      set({ databases, isLoading: false })
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error', isLoading: false })
    }
  },

  createDatabase: async (name: string) => {
    set({ isLoading: true, error: null })
    try {
      const newDatabase = await api.databases.create(name)
      set((state) => ({
        databases: [...state.databases, newDatabase],
        isLoading: false,
      }))
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error', isLoading: false })
    }
  },

  deleteDatabase: async (id: string) => {
    set({ isLoading: true, error: null })
    try {
      await api.databases.delete(id)
      set((state) => ({
        databases: state.databases.filter((db) => db.id !== id),
        selectedDatabaseId: state.selectedDatabaseId === id ? null : state.selectedDatabaseId,
        isLoading: false,
      }))
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error', isLoading: false })
    }
  },

  selectDatabase: (id: string) => set({ selectedDatabaseId: id }),

  fetchTemplates: async (databaseId: string) => {
    set({ isLoading: true, error: null })
    try {
      const templates = await api.templates.getAll(databaseId)
      set({ templates, isLoading: false })
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error', isLoading: false })
    }
  },

  createTemplate: async (databaseId: string, name: string) => {
    set({ isLoading: true, error: null })
    try {
      const newTemplate = await api.templates.create(databaseId, name)
      set((state) => ({
        templates: [...state.templates, newTemplate],
        isLoading: false,
      }))
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error', isLoading: false })
    }
  },

  updateTemplate: async (id: string, updates: Partial<Template>) => {
    set({ isLoading: true, error: null })
    try {
      const updatedTemplate = await api.templates.update(id, updates)
      set((state) => ({
        templates: state.templates.map((t) => (t.id === id ? updatedTemplate : t)),
        isLoading: false,
      }))
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error', isLoading: false })
    }
  },

  deleteTemplate: async (id: string) => {
    set({ isLoading: true, error: null })
    try {
      await api.templates.delete(id)
      set((state) => ({
        templates: state.templates.filter((t) => t.id !== id),
        selectedTemplateId: state.selectedTemplateId === id ? null : state.selectedTemplateId,
        isLoading: false,
      }))
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error', isLoading: false })
    }
  },

  selectTemplate: (id: string) => set({ selectedTemplateId: id }),

  fetchReferenceBooks: async (templateId: string) => {
    set({ isLoading: true, error: null })
    try {
      const referenceBooks = await api.referenceBooks.getAll(templateId)
      set({ referenceBooks, isLoading: false })
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error', isLoading: false })
    }
  },

  createReferenceBook: async (templateId: string, name: string, description: string) => {
    set({ isLoading: true, error: null })
    try {
      const newReferenceBook = await api.referenceBooks.create(templateId, name, description)
      set((state) => ({
        referenceBooks: [...state.referenceBooks, newReferenceBook],
        isLoading: false,
      }))
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error', isLoading: false })
    }
  },

  updateReferenceBook: async (id: string, updates: Partial<ReferenceBook>) => {
    set({ isLoading: true, error: null })
    try {
      const updatedReferenceBook = await api.referenceBooks.update(id, updates)
      set((state) => ({
        referenceBooks: state.referenceBooks.map((rb) =>
          rb.id === id ? updatedReferenceBook : rb
        ),
        isLoading: false,
      }))
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error', isLoading: false })
    }
  },

  deleteReferenceBook: async (id: string) => {
    set({ isLoading: true, error: null })
    try {
      await api.referenceBooks.delete(id)
      set((state) => ({
        referenceBooks: state.referenceBooks.filter((rb) => rb.id !== id),
        isLoading: false,
      }))
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error', isLoading: false })
    }
  },

  addField: async (templateId: string, field: TemplateField) => {
    set((state) => {
      const template = state.templates.find((t) => t.id === templateId)
      if (!template) return state
      return {
        templates: state.templates.map((t) =>
          t.id === templateId
            ? { ...t, fields: [...t.fields, field], updatedAt: Date.now() }
            : t
        ),
      }
    })
  },

  updateField: async (templateId: string, fieldId: string, updates: Partial<TemplateField>) => {
    set((state) => {
      const template = state.templates.find((t) => t.id === templateId)
      if (!template) return state
      return {
        templates: state.templates.map((t) =>
          t.id === templateId
            ? {
                ...t,
                fields: t.fields.map((f) =>
                  f.id === fieldId ? { ...f, ...updates } : f
                ),
                updatedAt: Date.now(),
              }
            : t
        ),
      }
    })
  },

  removeField: async (templateId: string, fieldId: string) => {
    set((state) => {
      const template = state.templates.find((t) => t.id === templateId)
      if (!template) return state
      return {
        templates: state.templates.map((t) =>
          t.id === templateId
            ? {
                ...t,
                fields: t.fields.filter((f) => f.id !== fieldId),
                updatedAt: Date.now(),
              }
            : t
        ),
      }
    })
  },

  fetchEntities: async (databaseId: string) => {
    set({ isLoading: true, error: null })
    try {
      const entities = await api.entities.getAll(databaseId)
      set({ entities, isLoading: false })
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error', isLoading: false })
    }
  },

  createEntity: async (databaseId: string, data: { name: string; uid: string; tid: string; templateId: string; fieldValues: EntityFieldValue[] }) => {
    set({ isLoading: true, error: null })
    try {
      const newEntity = await api.entities.create(databaseId, data)
      set((state) => ({
        entities: [...state.entities, newEntity],
        isLoading: false,
      }))
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error', isLoading: false })
    }
  },

  updateEntity: async (id: string, updates: Partial<Entity>) => {
    set({ isLoading: true, error: null })
    try {
      const updatedEntity = await api.entities.update(id, updates)
      set((state) => ({
        entities: state.entities.map((e) => (e.id === id ? updatedEntity : e)),
        isLoading: false,
      }))
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error', isLoading: false })
    }
  },

  deleteEntity: async (id: string) => {
    set({ isLoading: true, error: null })
    try {
      await api.entities.delete(id)
      set((state) => ({
        entities: state.entities.filter((e) => e.id !== id),
        selectedEntityId: state.selectedEntityId === id ? null : state.selectedEntityId,
        isLoading: false,
      }))
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error', isLoading: false })
    }
  },

  selectEntity: (id: string | null) => set({ selectedEntityId: id }),

  clearError: () => set({ error: null }),
}))
