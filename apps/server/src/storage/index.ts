export type FieldType = 'text-short' | 'text-long' | 'number' | 'reference-book'

export interface TemplateField {
  id: string
  name: string
  type: FieldType
  required: boolean
  referenceBookId?: string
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

class Storage {
  private databases = new Map<string, Database>()
  private templates = new Map<string, Template>()
  private referenceBooks = new Map<string, ReferenceBook>()
  private entities = new Map<string, Entity>()

  // Database operations
  getDatabases(): Database[] {
    return Array.from(this.databases.values())
  }

  getDatabase(id: string): Database | undefined {
    return this.databases.get(id)
  }

  createDatabase(name: string): Database {
    const id = crypto.randomUUID()
    const now = Date.now()
    const database: Database = {
      id,
      name,
      createdAt: now,
      updatedAt: now,
    }
    this.databases.set(id, database)
    return database
  }

  updateDatabase(id: string, updates: Partial<Database>): Database {
    const database = this.databases.get(id)
    if (!database) throw new Error('Database not found')
    const updated = { ...database, ...updates, updatedAt: Date.now() }
    this.databases.set(id, updated)
    return updated
  }

  deleteDatabase(id: string): void {
    this.databases.delete(id)
    // Also delete all templates and reference books associated with this database
    Array.from(this.templates.values()).forEach((t) => {
      if (t.databaseId === id) {
        this.templates.delete(t.id)
      }
    })
    // Also delete all entities associated with this database
    Array.from(this.entities.values()).forEach((e) => {
      if (e.databaseId === id) {
        this.entities.delete(e.id)
      }
    })
  }

  // Template operations
  getTemplatesByDatabase(databaseId: string): Template[] {
    return Array.from(this.templates.values()).filter((t) => t.databaseId === databaseId)
  }

  getTemplate(id: string): Template | undefined {
    return this.templates.get(id)
  }

  createTemplate(databaseId: string, name: string): Template {
    const id = crypto.randomUUID()
    const now = Date.now()
    const template: Template = {
      id,
      name,
      databaseId,
      fields: [],
      referenceBooks: [],
      createdAt: now,
      updatedAt: now,
    }
    this.templates.set(id, template)
    return template
  }

  updateTemplate(id: string, updates: Partial<Template>): Template {
    const template = this.templates.get(id)
    if (!template) throw new Error('Template not found')
    const updated = { ...template, ...updates, updatedAt: Date.now() }
    this.templates.set(id, updated)
    return updated
  }

  deleteTemplate(id: string): void {
    this.templates.delete(id)
    // Also delete all entities referencing this template
    Array.from(this.entities.values()).forEach((e) => {
      if (e.templateId === id) {
        this.entities.delete(e.id)
      }
    })
  }

  // Reference Book operations
  getReferenceBooksByTemplate(templateId: string): ReferenceBook[] {
    const template = this.templates.get(templateId)
    return template ? template.referenceBooks : []
  }

  getReferenceBook(id: string): ReferenceBook | undefined {
    return this.referenceBooks.get(id)
  }

  createReferenceBook(name: string, description: string): ReferenceBook {
    const id = crypto.randomUUID()
    const now = Date.now()
    const referenceBook: ReferenceBook = {
      id,
      name,
      description,
      entries: [],
      createdAt: now,
      updatedAt: now,
    }
    this.referenceBooks.set(id, referenceBook)
    return referenceBook
  }

  updateReferenceBook(id: string, updates: Partial<ReferenceBook>): ReferenceBook {
    const referenceBook = this.referenceBooks.get(id)
    if (!referenceBook) throw new Error('Reference book not found')
    const updated = { ...referenceBook, ...updates, updatedAt: Date.now() }
    this.referenceBooks.set(id, updated)
    return updated
  }

  deleteReferenceBook(id: string): void {
    this.referenceBooks.delete(id)
    // Remove from all templates
    this.templates.forEach((template) => {
      template.referenceBooks = template.referenceBooks.filter((rb) => rb.id !== id)
    })
  }

  // Entity operations
  getEntitiesByDatabase(databaseId: string): Entity[] {
    return Array.from(this.entities.values()).filter((e) => e.databaseId === databaseId)
  }

  getEntity(id: string): Entity | undefined {
    return this.entities.get(id)
  }

  createEntity(databaseId: string, data: { name: string; uid: string; tid: string; templateId: string; fieldValues: EntityFieldValue[] }): Entity {
    const id = crypto.randomUUID()
    const now = Date.now()
    const entity: Entity = {
      id,
      name: data.name,
      uid: data.uid,
      tid: data.tid,
      templateId: data.templateId,
      databaseId,
      fieldValues: data.fieldValues,
      createdAt: now,
      updatedAt: now,
    }
    this.entities.set(id, entity)
    return entity
  }

  updateEntity(id: string, updates: Partial<Entity>): Entity {
    const entity = this.entities.get(id)
    if (!entity) throw new Error('Entity not found')
    const updated = { ...entity, ...updates, updatedAt: Date.now() }
    this.entities.set(id, updated)
    return updated
  }

  deleteEntity(id: string): void {
    this.entities.delete(id)
  }
}

export const storage = new Storage()
