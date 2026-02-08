import { useEffect } from 'react'
import { Plus } from 'lucide-react'
import { useDatabaseStore } from '@/stores/databaseStore'
import { useUIStore } from '@/stores/uiStore'
import { Button } from '@/components/ui/Button'
import { TemplateList } from './TemplateList'
import { TemplateModal } from './TemplateModal'

export function TemplatesSection() {
  const { selectedDatabaseId, templates, fetchTemplates } = useDatabaseStore()
  const { isTemplateModalOpen, setTemplateModalOpen } = useUIStore()

  useEffect(() => {
    if (selectedDatabaseId) {
      fetchTemplates(selectedDatabaseId)
    }
  }, [selectedDatabaseId, fetchTemplates])

  return (
    <div className="h-full flex flex-col gap-4 overflow-hidden">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-foreground">Templates</h2>
        <Button
          variant="primary"
          size="md"
          onClick={() => setTemplateModalOpen(true, 'create')}
        >
          <Plus size={18} className="mr-1" />
          New Template
        </Button>
      </div>

      <div className="flex-1 overflow-hidden">
        <TemplateList templates={templates} />
      </div>

      <TemplateModal isOpen={isTemplateModalOpen} onClose={() => setTemplateModalOpen(false)} />
    </div>
  )
}
