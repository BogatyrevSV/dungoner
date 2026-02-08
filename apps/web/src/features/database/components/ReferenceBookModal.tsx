import { useState, useEffect } from 'react'
import type { ReferenceBook, ReferenceBookEntry } from '@/types'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Textarea } from '@/components/ui/Textarea'
import { ReferenceBookEntryEditor } from './ReferenceBookEntryEditor'

interface ReferenceBookModalProps {
  isOpen: boolean
  onClose: () => void
  existingBook?: ReferenceBook | null
  onSave: (book: ReferenceBook) => void
}

export function ReferenceBookModal({
  isOpen,
  onClose,
  existingBook,
  onSave,
}: ReferenceBookModalProps) {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [entries, setEntries] = useState<ReferenceBookEntry[]>([])
  const [error, setError] = useState('')

  useEffect(() => {
    if (isOpen) {
      setError('')
      if (existingBook) {
        setName(existingBook.name)
        setDescription(existingBook.description)
        setEntries(existingBook.entries)
      } else {
        setName('')
        setDescription('')
        setEntries([])
      }
    }
  }, [isOpen, existingBook])

  const handleSubmit = (e?: React.FormEvent | React.MouseEvent) => {
    e?.preventDefault()
    setError('')

    if (!name.trim()) {
      setError('Reference book name is required')
      return
    }

    const book: ReferenceBook = {
      id: existingBook?.id || crypto.randomUUID(),
      name,
      description,
      entries,
      createdAt: existingBook?.createdAt || Date.now(),
      updatedAt: Date.now(),
    }

    onSave(book)
    onClose()
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={existingBook ? 'Edit Reference Book' : 'Create Reference Book'}
      size="lg"
    >
      <div className="flex flex-col h-96 space-y-4">
        <Input
          label="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g., Classes"
          error={error ? 'Name is required' : ''}
          required
          autoFocus
        />

        <Textarea
          label="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="e.g., List of available character classes"
          rows={2}
        />

        <div className="flex-1 overflow-hidden flex flex-col">
          <label className="text-sm font-medium text-foreground mb-2">Entries</label>
          <ReferenceBookEntryEditor
            entries={entries}
            onEntriesChange={setEntries}
          />
        </div>

        <div className="flex gap-2 justify-end border-t border-border pt-4">
          <Button type="button" variant="secondary" onClick={(e) => {
            e.stopPropagation()
            onClose()
          }}>
            Cancel
          </Button>
          <Button type="button" variant="primary" onClick={(e) => {
            e.stopPropagation()
            handleSubmit(e as any)
          }}>
            {existingBook ? 'Update' : 'Create'}
          </Button>
        </div>
      </div>
    </Modal>
  )
}
