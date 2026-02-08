import { Edit, Trash2 } from 'lucide-react'
import { useState } from 'react'
import type { Template } from '@/types'
import { useDatabaseStore } from '@/stores/databaseStore'
import { useUIStore } from '@/stores/uiStore'
import { Button } from '@/components/ui/Button'

interface TemplateListProps {
  templates: Template[]
}

export function TemplateList({ templates }: TemplateListProps) {
  const { deleteTemplate, selectTemplate } = useDatabaseStore()
  const { setTemplateModalOpen } = useUIStore()
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const handleEdit = (template: Template) => {
    selectTemplate(template.id)
    setTemplateModalOpen(true, 'edit')
  }

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this template?')) {
      setDeletingId(id)
      await deleteTemplate(id)
      setDeletingId(null)
    }
  }

  if (templates.length === 0) {
    return (
      <div className="h-full flex items-center justify-center text-muted-foreground">
        <p>No templates yet. Create one to get started!</p>
      </div>
    )
  }

  return (
    <div className="overflow-y-auto h-full space-y-2">
      {templates.map((template) => (
        <div
          key={template.id}
          className="bg-card border border-border rounded-lg p-4 flex items-center justify-between hover:border-primary transition-colors"
        >
          <div className="flex-1">
            <h3 className="text-sm font-semibold text-foreground">{template.name}</h3>
            <p className="text-xs text-muted-foreground mt-1">
              {template.fields.length} field{template.fields.length !== 1 ? 's' : ''}
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              Created {new Date(template.createdAt).toLocaleDateString()}
            </p>
          </div>

          <div className="flex gap-2 ml-4">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => handleEdit(template)}
            >
              <Edit size={16} />
            </Button>
            <Button
              variant="danger"
              size="sm"
              onClick={() => handleDelete(template.id)}
              loading={deletingId === template.id}
            >
              <Trash2 size={16} />
            </Button>
          </div>
        </div>
      ))}
    </div>
  )
}
