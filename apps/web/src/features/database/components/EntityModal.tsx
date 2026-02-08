import { useState, useEffect } from 'react'
import type { EntityFieldValue } from '@/types'
import { useDatabaseStore } from '@/stores/databaseStore'
import { useUIStore } from '@/stores/uiStore'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { TemplateSearchSelector } from './TemplateSearchSelector'
import { cn } from '@/lib/utils'

interface EntityModalProps {
  isOpen: boolean
  onClose: () => void
}

export function EntityModal({ isOpen, onClose }: EntityModalProps) {
  const {
    selectedDatabaseId,
    templates,
    entities,
    selectedEntityId,
    createEntity,
    updateEntity,
    isLoading,
  } = useDatabaseStore()
  const { entityModalMode } = useUIStore()

  const [name, setName] = useState('')
  const [uid, setUid] = useState('')
  const [tid, setTid] = useState('')
  const [templateId, setTemplateId] = useState<string | null>(null)
  const [fieldValues, setFieldValues] = useState<EntityFieldValue[]>([])
  const [error, setError] = useState('')

  const isViewMode = entityModalMode === 'view'
  const isEditMode = entityModalMode === 'edit'
  const currentEntity = (isEditMode || isViewMode)
    ? entities.find((e) => e.id === selectedEntityId)
    : null

  const selectedTemplate = templateId
    ? templates.find((t) => t.id === templateId)
    : null

  useEffect(() => {
    if (isOpen) {
      setError('')
      if ((isEditMode || isViewMode) && currentEntity) {
        setName(currentEntity.name)
        setUid(currentEntity.uid)
        setTid(currentEntity.tid)
        setTemplateId(currentEntity.templateId)
        setFieldValues(currentEntity.fieldValues)
      } else {
        setName('')
        setUid('')
        setTid('')
        setTemplateId(null)
        setFieldValues([])
      }
    }
  }, [isOpen, isEditMode, isViewMode, currentEntity])

  const handleTemplateChange = (newTemplateId: string) => {
    setTemplateId(newTemplateId)
    setFieldValues([])
  }

  const getFieldValue = (fieldId: string): string => {
    return fieldValues.find((fv) => fv.fieldId === fieldId)?.value ?? ''
  }

  const setFieldValue = (fieldId: string, value: string) => {
    setFieldValues((prev) => {
      const existing = prev.find((fv) => fv.fieldId === fieldId)
      if (existing) {
        return prev.map((fv) => (fv.fieldId === fieldId ? { ...fv, value } : fv))
      }
      return [...prev, { fieldId, value }]
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!name.trim()) {
      setError('Name is required')
      return
    }
    if (!uid.trim()) {
      setError('UID is required')
      return
    }
    if (!tid.trim()) {
      setError('TID is required')
      return
    }
    if (!templateId) {
      setError('Please select a template')
      return
    }

    try {
      if (isEditMode && currentEntity) {
        await updateEntity(currentEntity.id, {
          name,
          uid,
          tid,
          templateId,
          fieldValues,
        })
      } else {
        if (!selectedDatabaseId) {
          setError('Please select a database first')
          return
        }
        await createEntity(selectedDatabaseId, {
          name,
          uid,
          tid,
          templateId,
          fieldValues,
        })
      }
      onClose()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save entity')
    }
  }

  const getReferenceBookEntries = (referenceBookId: string) => {
    if (!selectedTemplate) return []
    const refBook = selectedTemplate.referenceBooks.find((rb) => rb.id === referenceBookId)
    return refBook?.entries ?? []
  }

  const modalTitle = isViewMode
    ? 'View Entity'
    : isEditMode
      ? 'Edit Entity'
      : 'Create Entity'

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={modalTitle}
      size="lg"
    >
      <form onSubmit={handleSubmit} className="flex flex-col h-96 space-y-4">
        <div className="flex-1 overflow-y-auto space-y-4">
          <TemplateSearchSelector
            templates={templates}
            selectedTemplateId={templateId}
            onSelect={handleTemplateChange}
            disabled={isViewMode}
          />

          <Input
            label="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Entity name"
            required
            readOnly={isViewMode}
          />

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="UID"
              value={uid}
              onChange={(e) => setUid(e.target.value)}
              placeholder="Unique identifier"
              required
              readOnly={isViewMode}
            />
            <Input
              label="TID"
              value={tid}
              onChange={(e) => setTid(e.target.value)}
              placeholder="Type identifier"
              required
              readOnly={isViewMode}
            />
          </div>

          {selectedTemplate && selectedTemplate.fields.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-sm font-medium text-foreground border-b border-border pb-1">
                Template Fields
              </h3>
              {selectedTemplate.fields.map((field) => {
                if (field.type === 'text-short') {
                  return (
                    <Input
                      key={field.id}
                      label={field.name}
                      value={getFieldValue(field.id)}
                      onChange={(e) => setFieldValue(field.id, e.target.value)}
                      placeholder={field.name}
                      required={field.required}
                      readOnly={isViewMode}
                    />
                  )
                }

                if (field.type === 'text-long') {
                  return (
                    <div key={field.id} className="space-y-1.5">
                      <label className="block text-sm font-medium text-foreground">
                        {field.name}
                        {field.required && <span className="text-red-500 ml-1">*</span>}
                      </label>
                      <textarea
                        value={getFieldValue(field.id)}
                        onChange={(e) => setFieldValue(field.id, e.target.value)}
                        placeholder={field.name}
                        readOnly={isViewMode}
                        rows={3}
                        className={cn(
                          'w-full px-3 py-2 rounded-lg',
                          'bg-secondary text-foreground',
                          'border border-border',
                          'placeholder-muted-foreground',
                          'focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent',
                          'transition-colors resize-none'
                        )}
                      />
                    </div>
                  )
                }

                if (field.type === 'number') {
                  return (
                    <Input
                      key={field.id}
                      label={field.name}
                      type="number"
                      value={getFieldValue(field.id)}
                      onChange={(e) => setFieldValue(field.id, e.target.value)}
                      placeholder={field.name}
                      required={field.required}
                      readOnly={isViewMode}
                    />
                  )
                }

                if (field.type === 'reference-book' && field.referenceBookId) {
                  const entries = getReferenceBookEntries(field.referenceBookId)
                  return (
                    <div key={field.id} className="space-y-1.5">
                      <label className="block text-sm font-medium text-foreground">
                        {field.name}
                        {field.required && <span className="text-red-500 ml-1">*</span>}
                      </label>
                      <select
                        value={getFieldValue(field.id)}
                        onChange={(e) => setFieldValue(field.id, e.target.value)}
                        disabled={isViewMode}
                        className={cn(
                          'w-full px-3 py-2 rounded-lg',
                          'bg-secondary text-foreground',
                          'border border-border',
                          'focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent',
                          'transition-colors',
                          isViewMode && 'opacity-50 cursor-not-allowed'
                        )}
                      >
                        <option value="">Select...</option>
                        {entries.map((entry) => (
                          <option key={entry.id} value={entry.key}>
                            {entry.key} — {entry.value}
                          </option>
                        ))}
                      </select>
                    </div>
                  )
                }

                return null
              })}
            </div>
          )}
        </div>

        {error && (
          <p className="text-xs text-red-500">{error}</p>
        )}

        {!isViewMode && (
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
        )}

        {isViewMode && (
          <div className="flex gap-2 justify-end border-t border-border pt-4">
            <Button type="button" variant="secondary" onClick={(e) => {
              e.stopPropagation()
              onClose()
            }}>
              Close
            </Button>
          </div>
        )}
      </form>
    </Modal>
  )
}
