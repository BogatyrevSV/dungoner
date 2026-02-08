import type { Database, Template, ReferenceBook, Entity, EntityFieldValue } from '@/types'

// Use import.meta.env which is available in Vite
const API_BASE_URL = typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_URL
  ? import.meta.env.VITE_API_URL
  : 'http://localhost:3001'

export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message)
    this.name = 'ApiError'
  }
}

class ApiClient {
  private baseUrl: string

  constructor(baseUrl: string = API_BASE_URL) {
    this.baseUrl = baseUrl
  }

  async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    })

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Unknown error' }))
      throw new ApiError(response.status, error.message || response.statusText)
    }

    return response.json()
  }

  // Database endpoints
  databases = {
    getAll: () => this.request<Database[]>('/api/databases'),
    create: (name: string) =>
      this.request<Database>('/api/databases', {
        method: 'POST',
        body: JSON.stringify({ name }),
      }),
    delete: (id: string) =>
      this.request<void>(`/api/databases/${id}`, {
        method: 'DELETE',
      }),
  }

  // Template endpoints
  templates = {
    getAll: (databaseId: string) =>
      this.request<Template[]>(`/api/databases/${databaseId}/templates`),
    getById: (id: string) => this.request<Template>(`/api/templates/${id}`),
    create: (databaseId: string, name: string) =>
      this.request<Template>(`/api/databases/${databaseId}/templates`, {
        method: 'POST',
        body: JSON.stringify({ name }),
      }),
    update: (id: string, data: Partial<Template>) =>
      this.request<Template>(`/api/templates/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
      }),
    delete: (id: string) =>
      this.request<void>(`/api/templates/${id}`, {
        method: 'DELETE',
      }),
  }

  // Entity endpoints
  entities = {
    getAll: (databaseId: string) =>
      this.request<Entity[]>(`/api/databases/${databaseId}/entities`),
    getById: (id: string) => this.request<Entity>(`/api/entities/${id}`),
    create: (databaseId: string, data: { name: string; uid: string; tid: string; templateId: string; fieldValues: EntityFieldValue[] }) =>
      this.request<Entity>(`/api/databases/${databaseId}/entities`, {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    update: (id: string, data: Partial<Entity>) =>
      this.request<Entity>(`/api/entities/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
      }),
    delete: (id: string) =>
      this.request<void>(`/api/entities/${id}`, {
        method: 'DELETE',
      }),
  }

  // Reference Book endpoints
  referenceBooks = {
    getAll: (templateId: string) =>
      this.request<ReferenceBook[]>(`/api/templates/${templateId}/reference-books`),
    getById: (id: string) => this.request<ReferenceBook>(`/api/reference-books/${id}`),
    create: (templateId: string, name: string, description: string) =>
      this.request<ReferenceBook>(`/api/templates/${templateId}/reference-books`, {
        method: 'POST',
        body: JSON.stringify({ name, description }),
      }),
    update: (id: string, data: Partial<ReferenceBook>) =>
      this.request<ReferenceBook>(`/api/reference-books/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
      }),
    delete: (id: string) =>
      this.request<void>(`/api/reference-books/${id}`, {
        method: 'DELETE',
      }),
  }
}

export const api = new ApiClient()
