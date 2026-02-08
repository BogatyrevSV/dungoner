import { useEffect } from 'react'
import { Plus } from 'lucide-react'
import { useDatabaseStore } from '@/stores/databaseStore'
import { useUIStore } from '@/stores/uiStore'
import { Button } from '@/components/ui/Button'
import { EntityList } from './EntityList'
import { EntityModal } from './EntityModal'

export function EntitiesSection() {
  const { selectedDatabaseId, entities, fetchEntities } = useDatabaseStore()
  const { isEntityModalOpen, setEntityModalOpen } = useUIStore()

  useEffect(() => {
    if (selectedDatabaseId) {
      fetchEntities(selectedDatabaseId)
    }
  }, [selectedDatabaseId, fetchEntities])

  return (
    <div className="h-full flex flex-col gap-4 overflow-hidden">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-foreground">Entities</h2>
        <Button
          variant="primary"
          size="md"
          onClick={() => setEntityModalOpen(true, 'create')}
        >
          <Plus size={18} className="mr-1" />
          New Entity
        </Button>
      </div>

      <div className="flex-1 overflow-hidden">
        <EntityList entities={entities} />
      </div>

      <EntityModal isOpen={isEntityModalOpen} onClose={() => setEntityModalOpen(false)} />
    </div>
  )
}
