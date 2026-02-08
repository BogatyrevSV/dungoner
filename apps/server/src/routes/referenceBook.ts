import express from 'express'
import { storage } from '../storage/index.js'

const router: express.Router = express.Router()

// Get reference books by template
router.get('/templates/:templateId/reference-books', (req, res) => {
  try {
    const { templateId } = req.params

    const template = storage.getTemplate(templateId)
    if (!template) {
      return res.status(404).json({ message: 'Template not found' })
    }

    const referenceBooks = storage.getReferenceBooksByTemplate(templateId)
    res.json(referenceBooks)
  } catch (error) {
    res.status(500).json({ message: error instanceof Error ? error.message : 'Unknown error' })
  }
})

// Get reference book by id
router.get('/reference-books/:id', (req, res) => {
  try {
    const { id } = req.params
    const referenceBook = storage.getReferenceBook(id)

    if (!referenceBook) {
      return res.status(404).json({ message: 'Reference book not found' })
    }

    res.json(referenceBook)
  } catch (error) {
    res.status(500).json({ message: error instanceof Error ? error.message : 'Unknown error' })
  }
})

// Create reference book
router.post('/templates/:templateId/reference-books', (req, res) => {
  try {
    const { templateId } = req.params
    const { name, description } = req.body

    if (!name || typeof name !== 'string') {
      return res.status(400).json({ message: 'Name is required' })
    }

    const template = storage.getTemplate(templateId)
    if (!template) {
      return res.status(404).json({ message: 'Template not found' })
    }

    const referenceBook = storage.createReferenceBook(name, description || '')
    template.referenceBooks.push(referenceBook)
    storage.updateTemplate(templateId, template)

    res.status(201).json(referenceBook)
  } catch (error) {
    res.status(500).json({ message: error instanceof Error ? error.message : 'Unknown error' })
  }
})

// Update reference book
router.put('/reference-books/:id', (req, res) => {
  try {
    const { id } = req.params
    const updates = req.body

    const referenceBook = storage.getReferenceBook(id)
    if (!referenceBook) {
      return res.status(404).json({ message: 'Reference book not found' })
    }

    const updated = storage.updateReferenceBook(id, updates)
    res.json(updated)
  } catch (error) {
    res.status(500).json({ message: error instanceof Error ? error.message : 'Unknown error' })
  }
})

// Delete reference book
router.delete('/reference-books/:id', (req, res) => {
  try {
    const { id } = req.params

    const referenceBook = storage.getReferenceBook(id)
    if (!referenceBook) {
      return res.status(404).json({ message: 'Reference book not found' })
    }

    storage.deleteReferenceBook(id)
    res.json({ message: 'Reference book deleted' })
  } catch (error) {
    res.status(500).json({ message: error instanceof Error ? error.message : 'Unknown error' })
  }
})

export default router
