import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { useDatabaseStore } from '@/stores/databaseStore'
import { useUIStore } from '@/stores/uiStore'
import { Select } from '@/components/ui/Select'
import { Button } from '@/components/ui/Button'
import { DatabaseModal } from './DatabaseModal'

export function DatabaseSelector() {
  const { databases, selectedDatabaseId, selectDatabase, deleteDatabase } = useDatabaseStore()
  const { isDatabaseModalOpen, setDatabaseModalOpen } = useUIStore()
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this database?')) {
      setDeletingId(id)
      await deleteDatabase(id)
      setDeletingId(null)
    }
  }

  const databaseOptions = databases.map((db) => ({
    value: db.id,
    label: db.name,
  }))

  return (
    <div className="flex gap-2 items-end">
      <div className="flex-1">
        <Select
          label="Database"
          options={databaseOptions}
          value={selectedDatabaseId}
          onChange={selectDatabase}
          placeholder="Select a database"
          required
        />
      </div>

      <Button
        variant="primary"
        size="md"
        onClick={() => setDatabaseModalOpen(true)}
        className="self-end"
      >
        <Plus size={18} className="mr-1" />
        New
      </Button>

      {selectedDatabaseId && (
        <Button
          variant="danger"
          size="md"
          onClick={() => handleDelete(selectedDatabaseId)}
          loading={deletingId === selectedDatabaseId}
          className="self-end"
        >
          <Trash2 size={18} />
        </Button>
      )}

      <DatabaseModal isOpen={isDatabaseModalOpen} onClose={() => setDatabaseModalOpen(false)} />
    </div>
  )
}
