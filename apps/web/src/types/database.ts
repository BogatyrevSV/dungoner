export type FieldType = 'text-short' | 'text-long' | 'number' | 'reference-book'

export interface TemplateField {
  id: string
  name: string
  type: FieldType
  required: boolean
  referenceBookId?: string
}

export interface Template {
  id: string
  name: string
  databaseId: string
  fields: TemplateField[]
  referenceBooks: ReferenceBook[]
  createdAt: number
  updatedAt: number
}

export interface Database {
  id: string
  name: string
  createdAt: number
  updatedAt: number
}

export interface ReferenceBookEntry {
  id: string
  key: string
  value: string
  metadata?: Record<string, unknown>
}

export interface ReferenceBook {
  id: string
  name: string
  description: string
  entries: ReferenceBookEntry[]
  createdAt: number
  updatedAt: number
}

export interface EntityFieldValue {
  fieldId: string
  value: string
}

export interface Entity {
  id: string
  name: string
  uid: string
  tid: string
  templateId: string
  databaseId: string
  fieldValues: EntityFieldValue[]
  createdAt: number
  updatedAt: number
}
