import { useState, useEffect } from 'react'
import type { TemplateField, ReferenceBook } from '@/types'
import { useDatabaseStore } from '@/stores/databaseStore'
import { useUIStore } from '@/stores/uiStore'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { TemplateFieldEditor } from './TemplateFieldEditor'
import { ReferenceBookList } from './ReferenceBookList'

interface TemplateModalProps {
  isOpen: boolean
  onClose: () => void
}

type Tab = 'info' | 'fields' | 'references'

export function TemplateModal({ isOpen, onClose }: TemplateModalProps) {
  const {
    selectedDatabaseId,
    templates,
    selectedTemplateId,
    createTemplate,
    updateTemplate,
    isLoading,
  } = useDatabaseStore()
  const { templateModalMode } = useUIStore()

  const [tab, setTab] = useState<Tab>('info')
  const [name, setName] = useState('')
  const [fields, setFields] = useState<TemplateField[]>([])
  const [referenceBooks, setReferenceBooks] = useState<ReferenceBook[]>([])
  const [error, setError] = useState('')

  const isEditMode = templateModalMode === 'edit'
  const currentTemplate = isEditMode
    ? templates.find((t) => t.id === selectedTemplateId)
    : null

  useEffect(() => {
    if (isOpen) {
      setError('')
      setTab('info')
      if (isEditMode && currentTemplate) {
        setName(currentTemplate.name)
        setFields(currentTemplate.fields)
        setReferenceBooks(currentTemplate.referenceBooks)
      } else {
        setName('')
        setFields([])
        setReferenceBooks([])
      }
    }
  }, [isOpen, isEditMode, currentTemplate])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!name.trim()) {
      setError('Template name is required')
      return
    }

    try {
      if (isEditMode && currentTemplate) {
        await updateTemplate(currentTemplate.id, {
          ...currentTemplate,
          name,
          fields,
          referenceBooks,
          updatedAt: Date.now(),
        })
      } else {
        if (!selectedDatabaseId) {
          setError('Please select a database first')
          return
        }
        await createTemplate(selectedDatabaseId, name)
      }
      onClose()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save template')
    }
  }

  const tabs: Array<{ id: Tab; label: string }> = [
    { id: 'info', label: 'Info' },
    { id: 'fields', label: 'Fields' },
    { id: 'references', label: 'Reference Books' },
  ]

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditMode ? 'Edit Template' : 'Create Template'}
      size="lg"
    >
      <form onSubmit={handleSubmit} className="flex flex-col h-96 space-y-4">
        {/* Tab Navigation */}
        <div className="flex gap-2 border-b border-border">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                setTab(t.id)
              }}
              className={`px-3 py-2 text-sm font-medium border-b-2 transition-colors ${
                tab === t.id
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-y-auto">
          {tab === 'info' && (
            <div className="space-y-4">
              <Input
                label="Template Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Character Sheet"
                error={error ? 'Template name is required' : ''}
                required
                autoFocus
              />
            </div>
          )}

          {tab === 'fields' && (
            <TemplateFieldEditor
              fields={fields}
              onFieldsChange={setFields}
              referenceBooks={referenceBooks}
            />
          )}

          {tab === 'references' && (
            <ReferenceBookList
              referenceBooks={referenceBooks}
              onReferenceBooksChange={setReferenceBooks}
            />
          )}
        </div>

        {error && tab !== 'info' && (
          <p className="text-xs text-red-500">{error}</p>
        )}

        {/* Actions */}
        <div className="flex gap-2 justify-end border-t border-border pt-4">
          <Button type="button" variant="secondary" onClick={(e) => {
            e.stopPropagation()
            onClose()
          }}>
            Cancel
          </Button>
          <Button variant="primary" type="submit" loading={isLoading}>
            {isEditMode ? 'Update' : 'Create'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}
