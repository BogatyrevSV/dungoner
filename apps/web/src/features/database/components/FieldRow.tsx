import { Trash2 } from 'lucide-react'
import type { TemplateField, ReferenceBook } from '@/types'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Button } from '@/components/ui/Button'

interface FieldRowProps {
  field: TemplateField
  onUpdate: (updates: Partial<TemplateField>) => void
  onRemove: () => void
  referenceBooks: ReferenceBook[]
}

const fieldTypeOptions = [
  { value: 'text-short', label: 'Text (short)' },
  { value: 'text-long', label: 'Text (long)' },
  { value: 'number', label: 'Number' },
  { value: 'reference-book', label: 'Reference Book' },
]

export function FieldRow({
  field,
  onUpdate,
  onRemove,
  referenceBooks,
}: FieldRowProps) {
  const referenceBookOptions = referenceBooks.map((rb) => ({
    value: rb.id,
    label: rb.name,
  }))

  return (
    <div className="space-y-2 p-3 bg-secondary rounded-lg border border-border">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        <Input
          label="Field Name"
          value={field.name}
          onChange={(e) => onUpdate({ name: e.target.value })}
          placeholder="e.g., Age"
          required
        />

        <Select
          label="Field Type"
          options={fieldTypeOptions}
          value={field.type}
          onChange={(value) => onUpdate({ type: value as any })}
          required
        />
      </div>

      {field.type === 'reference-book' && (
        <Select
          label="Reference Book"
          options={referenceBookOptions}
          value={field.referenceBookId || ''}
          onChange={(value) => onUpdate({ referenceBookId: value })}
          placeholder="Select a reference book"
        />
      )}

      <div className="flex items-center gap-4 pt-1">
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={field.required}
            onChange={(e) => onUpdate({ required: e.target.checked })}
            className="w-4 h-4 rounded border-border bg-secondary cursor-pointer"
          />
          <span className="text-foreground">Required</span>
        </label>

        <Button
          type="button"
          variant="danger"
          size="sm"
          onClick={onRemove}
          className="ml-auto"
        >
          <Trash2 size={16} />
        </Button>
      </div>
    </div>
  )
}
