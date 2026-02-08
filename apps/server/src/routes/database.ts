import express from 'express'
import { storage } from '../storage/index.js'

const router: express.Router = express.Router()

// Get all databases
router.get('/databases', (_req, res) => {
  try {
    const databases = storage.getDatabases()
    res.json(databases)
  } catch (error) {
    res.status(500).json({ message: error instanceof Error ? error.message : 'Unknown error' })
  }
})

// Create database
router.post('/databases', (req, res) => {
  try {
    const { name } = req.body

    if (!name || typeof name !== 'string') {
      return res.status(400).json({ message: 'Name is required' })
    }

    const database = storage.createDatabase(name)
    res.status(201).json(database)
  } catch (error) {
    res.status(500).json({ message: error instanceof Error ? error.message : 'Unknown error' })
  }
})

// Delete database
router.delete('/databases/:id', (req, res) => {
  try {
    const { id } = req.params
    const database = storage.getDatabase(id)

    if (!database) {
      return res.status(404).json({ message: 'Database not found' })
    }

    storage.deleteDatabase(id)
    res.json({ message: 'Database deleted' })
  } catch (error) {
    res.status(500).json({ message: error instanceof Error ? error.message : 'Unknown error' })
  }
})

export default router
