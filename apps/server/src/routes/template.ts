import express from 'express'
import { storage } from '../storage/index.js'

const router: express.Router = express.Router()

// Get templates by database
router.get('/databases/:databaseId/templates', (req, res) => {
  try {
    const { databaseId } = req.params

    const database = storage.getDatabase(databaseId)
    if (!database) {
      return res.status(404).json({ message: 'Database not found' })
    }

    const templates = storage.getTemplatesByDatabase(databaseId)
    res.json(templates)
  } catch (error) {
    res.status(500).json({ message: error instanceof Error ? error.message : 'Unknown error' })
  }
})

// Get template by id
router.get('/templates/:id', (req, res) => {
  try {
    const { id } = req.params
    const template = storage.getTemplate(id)

    if (!template) {
      return res.status(404).json({ message: 'Template not found' })
    }

    res.json(template)
  } catch (error) {
    res.status(500).json({ message: error instanceof Error ? error.message : 'Unknown error' })
  }
})

// Create template
router.post('/databases/:databaseId/templates', (req, res) => {
  try {
    const { databaseId } = req.params
    const { name } = req.body

    if (!name || typeof name !== 'string') {
      return res.status(400).json({ message: 'Name is required' })
    }

    const database = storage.getDatabase(databaseId)
    if (!database) {
      return res.status(404).json({ message: 'Database not found' })
    }

    const template = storage.createTemplate(databaseId, name)
    res.status(201).json(template)
  } catch (error) {
    res.status(500).json({ message: error instanceof Error ? error.message : 'Unknown error' })
  }
})

// Update template
router.put('/templates/:id', (req, res) => {
  try {
    const { id } = req.params
    const updates = req.body

    const template = storage.getTemplate(id)
    if (!template) {
      return res.status(404).json({ message: 'Template not found' })
    }

    const updated = storage.updateTemplate(id, updates)
    res.json(updated)
  } catch (error) {
    res.status(500).json({ message: error instanceof Error ? error.message : 'Unknown error' })
  }
})

// Delete template
router.delete('/templates/:id', (req, res) => {
  try {
    const { id } = req.params

    const template = storage.getTemplate(id)
    if (!template) {
      return res.status(404).json({ message: 'Template not found' })
    }

    storage.deleteTemplate(id)
    res.json({ message: 'Template deleted' })
  } catch (error) {
    res.status(500).json({ message: error instanceof Error ? error.message : 'Unknown error' })
  }
})

export default router
