import { useState, useRef, useEffect } from 'react'
import type { Template } from '@/types'
import { cn } from '@/lib/utils'

interface TemplateSearchSelectorProps {
  templates: Template[]
  selectedTemplateId: string | null
  onSelect: (templateId: string) => void
  disabled?: boolean
}

export function TemplateSearchSelector({
  templates,
  selectedTemplateId,
  onSelect,
  disabled = false,
}: TemplateSearchSelectorProps) {
  const [search, setSearch] = useState('')
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const selectedTemplate = templates.find((t) => t.id === selectedTemplateId)

  const filtered = templates.filter((t) =>
    t.name.toLowerCase().includes(search.toLowerCase())
  )

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSelect = (templateId: string) => {
    onSelect(templateId)
    setSearch('')
    setIsOpen(false)
  }

  return (
    <div className="space-y-1.5" ref={containerRef}>
      <label className="block text-sm font-medium text-foreground">
        Template <span className="text-red-500 ml-1">*</span>
      </label>
      <div className="relative">
        <input
          type="text"
          value={isOpen ? search : selectedTemplate?.name ?? ''}
          onChange={(e) => {
            setSearch(e.target.value)
            if (!isOpen) setIsOpen(true)
          }}
          onFocus={() => {
            setIsOpen(true)
            setSearch('')
          }}
          placeholder="Search templates..."
          disabled={disabled}
          className={cn(
            'w-full px-3 py-2 rounded-lg',
            'bg-secondary text-foreground',
            'border border-border',
            'placeholder-muted-foreground',
            'focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent',
            'transition-colors',
            disabled && 'opacity-50 cursor-not-allowed'
          )}
        />
        {isOpen && !disabled && (
          <div className="absolute z-10 w-full mt-1 bg-card border border-border rounded-lg shadow-lg max-h-48 overflow-y-auto">
            {filtered.length === 0 ? (
              <div className="px-3 py-2 text-sm text-muted-foreground">
                No templates found
              </div>
            ) : (
              filtered.map((template) => (
                <button
                  key={template.id}
                  type="button"
                  onClick={() => handleSelect(template.id)}
                  className={cn(
                    'w-full text-left px-3 py-2 text-sm hover:bg-muted transition-colors',
                    template.id === selectedTemplateId && 'bg-muted text-foreground font-medium'
                  )}
                >
                  {template.name}
                  <span className="text-xs text-muted-foreground ml-2">
                    ({template.fields.length} field{template.fields.length !== 1 ? 's' : ''})
                  </span>
                </button>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  )
}
