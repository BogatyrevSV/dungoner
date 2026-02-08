import { useState } from 'react'
import { Plus, Edit, Trash2 } from 'lucide-react'
import type { ReferenceBook } from '@/types'
import { Button } from '@/components/ui/Button'
import { ReferenceBookModal } from './ReferenceBookModal'

interface ReferenceBookListProps {
  referenceBooks: ReferenceBook[]
  onReferenceBooksChange: (books: ReferenceBook[]) => void
}

export function ReferenceBookList({
  referenceBooks,
  onReferenceBooksChange,
}: ReferenceBookListProps) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)

  const currentBook = editingId
    ? referenceBooks.find((rb) => rb.id === editingId)
    : null

  const handleAdd = (book: ReferenceBook) => {
    onReferenceBooksChange([...referenceBooks, book])
  }

  const handleUpdate = (book: ReferenceBook) => {
    onReferenceBooksChange(
      referenceBooks.map((rb) => (rb.id === book.id ? book : rb))
    )
  }

  const handleRemove = (id: string) => {
    onReferenceBooksChange(referenceBooks.filter((rb) => rb.id !== id))
  }

  const handleClose = () => {
    setIsModalOpen(false)
    setEditingId(null)
  }

  return (
    <div className="space-y-3">
      {referenceBooks.length === 0 ? (
        <div className="text-sm text-muted-foreground py-4 text-center">
          No reference books yet. Create one to get started!
        </div>
      ) : (
        referenceBooks.map((book) => (
          <div
            key={book.id}
            className="p-3 bg-secondary rounded-lg border border-border flex items-center justify-between"
          >
            <div className="flex-1">
              <p className="text-sm font-medium text-foreground">{book.name}</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                {book.entries.length} entr{book.entries.length !== 1 ? 'ies' : 'y'}
              </p>
            </div>
            <div className="flex gap-2 ml-4">
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => {
                  setEditingId(book.id)
                  setIsModalOpen(true)
                }}
              >
                <Edit size={16} />
              </Button>
              <Button
                type="button"
                variant="danger"
                size="sm"
                onClick={() => handleRemove(book.id)}
              >
                <Trash2 size={16} />
              </Button>
            </div>
          </div>
        ))
      )}

      <Button
        type="button"
        variant="secondary"
        size="sm"
        onClick={() => {
          setEditingId(null)
          setIsModalOpen(true)
        }}
        className="w-full"
      >
        <Plus size={16} className="mr-1" />
        Add Reference Book
      </Button>

      <ReferenceBookModal
        isOpen={isModalOpen}
        onClose={handleClose}
        existingBook={currentBook}
        onSave={currentBook ? handleUpdate : handleAdd}
      />
    </div>
  )
}
