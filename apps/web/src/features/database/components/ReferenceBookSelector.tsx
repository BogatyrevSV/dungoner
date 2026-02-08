import type { ReferenceBook } from '@/types'
import { Select } from '@/components/ui/Select'

interface ReferenceBookSelectorProps {
  referenceBooks: ReferenceBook[]
  value: string | null
  onChange: (id: string) => void
  label?: string
}

export function ReferenceBookSelector({
  referenceBooks,
  value,
  onChange,
  label = 'Reference Book',
}: ReferenceBookSelectorProps) {
  const options = referenceBooks.map((rb) => ({
    value: rb.id,
    label: `${rb.name} (${rb.entries.length} entries)`,
  }))

  return (
    <Select
      label={label}
      options={options}
      value={value || ''}
      onChange={onChange}
      placeholder="Select a reference book"
      searchable
    />
  )
}
