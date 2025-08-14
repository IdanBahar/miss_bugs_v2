import { bugService } from './bug.service.js'

export async function getBugs(req, res) {
  const { title, severity, sortBy, labels, pageIdx } = req.query
  const filterBy = {
    title,
    severity: +severity,
    sortBy,
    labels: [],
  }

  if (pageIdx) filterBy.pageIdx = +pageIdx
  if (labels) filterBy.labels = labels.split(',')
  try {
    const bugs = await bugService.query(filterBy)
    res.send(bugs)
  } catch (err) {
    loggerService.error(err)
    res.status(500).send('Internal Server Error')
  }
}

export async function getBugById(req, res) {
  const bugId = req.params.id
  try {
    const bug = await bugService.getById(bugId)
    res.send(bug)
  } catch (err) {
    loggerService.error(err)
    res.status(404).send('Bug not found')
  }
}

export async function addBug(req, res) {
  const { title, severity, createdAt, labels, description } = req.body
  const bugToSave = {
    title,
    severity: +severity,
    createdAt: +createdAt,
    labels,
    description,
  }
  try {
    const savedBug = await bugService.save(bugToSave)
    res.send(savedBug)
  } catch (err) {
    loggerService.error('Cannot save bug', err)
    res.status(500).send('Cannot save bug')
  }
}
export async function removeBug(req, res) {
  const bugId = req.params.id
  try {
    await bugService.remove(bugId)
    res.send(bugId + ' removed')
  } catch (err) {
    loggerService.error('Cannot remove bug', err)
    res.status(500).send('Cannot remove bug')
  }
}
export async function updateBug(req, res) {
  const { _id, title, severity, createdAt, labels, description } = req.body
  const bugToSave = {
    _id,
    title,
    severity: +severity,
    createdAt: +createdAt,
    labels,
    description,
  }
  try {
    const savedBug = await bugService.save(bugToSave)
    res.send(savedBug)
  } catch (err) {
    loggerService.error('Cannot save bug', err)
    res.status(500).send('Cannot save bug')
  }
}
