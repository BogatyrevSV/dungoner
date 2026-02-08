import { Plus } from 'lucide-react'
import type { TemplateField, ReferenceBook } from '@/types'
import { Button } from '@/components/ui/Button'
import { FieldRow } from './FieldRow'

interface TemplateFieldEditorProps {
  fields: TemplateField[]
  onFieldsChange: (fields: TemplateField[]) => void
  referenceBooks: ReferenceBook[]
}

export function TemplateFieldEditor({
  fields,
  onFieldsChange,
  referenceBooks,
}: TemplateFieldEditorProps) {
  const handleAddField = () => {
    const newField: TemplateField = {
      id: crypto.randomUUID(),
      name: '',
      type: 'text-short',
      required: false,
    }
    onFieldsChange([...fields, newField])
  }

  const handleUpdateField = (id: string, updates: Partial<TemplateField>) => {
    onFieldsChange(
      fields.map((f) => (f.id === id ? { ...f, ...updates } : f))
    )
  }

  const handleRemoveField = (id: string) => {
    onFieldsChange(fields.filter((f) => f.id !== id))
  }

  return (
    <div className="space-y-3">
      {fields.length === 0 ? (
        <div className="text-sm text-muted-foreground py-4 text-center">
          No fields yet. Add one to get started!
        </div>
      ) : (
        fields.map((field) => (
          <FieldRow
            key={field.id}
            field={field}
            onUpdate={(updates) => handleUpdateField(field.id, updates)}
            onRemove={() => handleRemoveField(field.id)}
            referenceBooks={referenceBooks}
          />
        ))
      )}

      <Button
        type="button"
        variant="secondary"
        size="sm"
        onClick={handleAddField}
        className="w-full"
      >
        <Plus size={16} className="mr-1" />
        Add Field
      </Button>
    </div>
  )
}
