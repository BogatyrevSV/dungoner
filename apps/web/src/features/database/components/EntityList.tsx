import { Eye, Edit, Trash2 } from 'lucide-react'
import { useState } from 'react'
import type { Entity } from '@/types'
import { useDatabaseStore } from '@/stores/databaseStore'
import { useUIStore } from '@/stores/uiStore'
import { Button } from '@/components/ui/Button'

interface EntityListProps {
  entities: Entity[]
}

export function EntityList({ entities }: EntityListProps) {
  const { deleteEntity, selectEntity, templates } = useDatabaseStore()
  const { setEntityModalOpen } = useUIStore()
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const getTemplateName = (templateId: string) => {
    const template = templates.find((t) => t.id === templateId)
    return template?.name ?? 'Unknown template'
  }

  const handleView = (entity: Entity) => {
    selectEntity(entity.id)
    setEntityModalOpen(true, 'view')
  }

  const handleEdit = (entity: Entity) => {
    selectEntity(entity.id)
    setEntityModalOpen(true, 'edit')
  }

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this entity?')) {
      setDeletingId(id)
      await deleteEntity(id)
      setDeletingId(null)
    }
  }

  if (entities.length === 0) {
    return (
      <div className="h-full flex items-center justify-center text-muted-foreground">
        <p>No entities yet. Create one to get started!</p>
      </div>
    )
  }

  return (
    <div className="overflow-y-auto h-full space-y-2">
      {entities.map((entity) => (
        <div
          key={entity.id}
          className="bg-card border border-border rounded-lg p-4 flex items-center justify-between hover:border-primary transition-colors"
        >
          <div className="flex-1">
            <h3 className="text-sm font-semibold text-foreground">{entity.name}</h3>
            <p className="text-xs text-muted-foreground mt-1">
              UID: {entity.uid} &middot; TID: {entity.tid}
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              Template: {getTemplateName(entity.templateId)}
            </p>
          </div>

          <div className="flex gap-2 ml-4">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => handleView(entity)}
            >
              <Eye size={16} />
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => handleEdit(entity)}
            >
              <Edit size={16} />
            </Button>
            <Button
              variant="danger"
              size="sm"
              onClick={() => handleDelete(entity.id)}
              loading={deletingId === entity.id}
            >
              <Trash2 size={16} />
            </Button>
          </div>
        </div>
      ))}
    </div>
  )
}
