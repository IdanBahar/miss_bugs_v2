import express from 'express'

import {
  addBug,
  getBugById,
  getBugs,
  removeBug,
  updateBug,
} from './bug.controller.js'

const router = express.Router()

router.get('/', getBugs)
router.get('/:id', getBugById)
router.delete('/:id', removeBug)
router.post('/', addBug)
router.put('/:bugId', updateBug)

export const bugRoutes = router
