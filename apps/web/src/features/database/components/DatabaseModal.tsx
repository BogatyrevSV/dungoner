import { useState } from 'react'
import { useDatabaseStore } from '@/stores/databaseStore'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'

interface DatabaseModalProps {
  isOpen: boolean
  onClose: () => void
}

export function DatabaseModal({ isOpen, onClose }: DatabaseModalProps) {
  const { createDatabase, isLoading } = useDatabaseStore()
  const [name, setName] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!name.trim()) {
      setError('Database name is required')
      return
    }

    try {
      await createDatabase(name)
      setName('')
      onClose()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create database')
    }
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Create Database">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Database Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g., D&D Campaign"
          error={error}
          required
          autoFocus
        />

        <div className="flex gap-2 justify-end">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" type="submit" loading={isLoading}>
            Create
          </Button>
        </div>
      </form>
    </Modal>
  )
}
