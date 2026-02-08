import { Plus, Trash2 } from 'lucide-react'
import type { ReferenceBookEntry } from '@/types'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'

interface ReferenceBookEntryEditorProps {
  entries: ReferenceBookEntry[]
  onEntriesChange: (entries: ReferenceBookEntry[]) => void
}

export function ReferenceBookEntryEditor({
  entries,
  onEntriesChange,
}: ReferenceBookEntryEditorProps) {
  const handleAddEntry = () => {
    const newEntry: ReferenceBookEntry = {
      id: crypto.randomUUID(),
      key: '',
      value: '',
    }
    onEntriesChange([...entries, newEntry])
  }

  const handleUpdateEntry = (id: string, key: string, value: string) => {
    onEntriesChange(
      entries.map((e) => (e.id === id ? { ...e, key, value } : e))
    )
  }

  const handleRemoveEntry = (id: string) => {
    onEntriesChange(entries.filter((e) => e.id !== id))
  }

  return (
    <div className="flex flex-col gap-2 overflow-hidden">
      <div className="flex-1 overflow-y-auto space-y-2">
        {entries.length === 0 ? (
          <div className="text-sm text-muted-foreground text-center py-4">
            No entries yet. Add one to get started!
          </div>
        ) : (
          entries.map((entry) => (
            <div key={entry.id} className="flex gap-2 items-end">
              <Input
                value={entry.key}
                onChange={(e) => handleUpdateEntry(entry.id, e.target.value, entry.value)}
                placeholder="Key (e.g., name)"
                className="flex-1"
              />
              <Input
                value={entry.value}
                onChange={(e) => handleUpdateEntry(entry.id, entry.key, e.target.value)}
                placeholder="Value"
                className="flex-1"
              />
              <Button
                type="button"
                variant="danger"
                size="sm"
                onClick={() => handleRemoveEntry(entry.id)}
              >
                <Trash2 size={16} />
              </Button>
            </div>
          ))
        )}
      </div>

      <Button
        type="button"
        variant="secondary"
        size="sm"
        onClick={handleAddEntry}
        className="w-full"
      >
        <Plus size={16} className="mr-1" />
        Add Entry
      </Button>
    </div>
  )
}
