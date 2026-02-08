import express from 'express'
import { storage } from '../storage/index.js'

const router: express.Router = express.Router()

// Get entities by database
router.get('/databases/:databaseId/entities', (req, res) => {
  try {
    const { databaseId } = req.params

    const database = storage.getDatabase(databaseId)
    if (!database) {
      return res.status(404).json({ message: 'Database not found' })
    }

    const entities = storage.getEntitiesByDatabase(databaseId)
    res.json(entities)
  } catch (error) {
    res.status(500).json({ message: error instanceof Error ? error.message : 'Unknown error' })
  }
})

// Get entity by id
router.get('/entities/:id', (req, res) => {
  try {
    const { id } = req.params
    const entity = storage.getEntity(id)

    if (!entity) {
      return res.status(404).json({ message: 'Entity not found' })
    }

    res.json(entity)
  } catch (error) {
    res.status(500).json({ message: error instanceof Error ? error.message : 'Unknown error' })
  }
})

// Create entity
router.post('/databases/:databaseId/entities', (req, res) => {
  try {
    const { databaseId } = req.params
    const { name, uid, tid, templateId, fieldValues } = req.body

    if (!name || typeof name !== 'string') {
      return res.status(400).json({ message: 'Name is required' })
    }
    if (!uid || typeof uid !== 'string') {
      return res.status(400).json({ message: 'UID is required' })
    }
    if (!tid || typeof tid !== 'string') {
      return res.status(400).json({ message: 'TID is required' })
    }
    if (!templateId || typeof templateId !== 'string') {
      return res.status(400).json({ message: 'Template ID is required' })
    }

    const database = storage.getDatabase(databaseId)
    if (!database) {
      return res.status(404).json({ message: 'Database not found' })
    }

    const template = storage.getTemplate(templateId)
    if (!template) {
      return res.status(404).json({ message: 'Template not found' })
    }

    const entity = storage.createEntity(databaseId, {
      name,
      uid,
      tid,
      templateId,
      fieldValues: fieldValues || [],
    })
    res.status(201).json(entity)
  } catch (error) {
    res.status(500).json({ message: error instanceof Error ? error.message : 'Unknown error' })
  }
})

// Update entity
router.put('/entities/:id', (req, res) => {
  try {
    const { id } = req.params
    const updates = req.body

    const entity = storage.getEntity(id)
    if (!entity) {
      return res.status(404).json({ message: 'Entity not found' })
    }

    const updated = storage.updateEntity(id, updates)
    res.json(updated)
  } catch (error) {
    res.status(500).json({ message: error instanceof Error ? error.message : 'Unknown error' })
  }
})

// Delete entity
router.delete('/entities/:id', (req, res) => {
  try {
    const { id } = req.params

    const entity = storage.getEntity(id)
    if (!entity) {
      return res.status(404).json({ message: 'Entity not found' })
    }

    storage.deleteEntity(id)
    res.json({ message: 'Entity deleted' })
  } catch (error) {
    res.status(500).json({ message: error instanceof Error ? error.message : 'Unknown error' })
  }
})

export default router
