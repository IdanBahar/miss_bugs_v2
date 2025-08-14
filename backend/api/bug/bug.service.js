import { loggerService } from '../../services/logger.service.js'
import {
  makeId,
  writeJsonFile,
  readJsonFile,
} from '../../services/util.service.js'
const bugs = readJsonFile('./data/bugs.json')
export const bugService = {
  query,
  getById,
  remove,
  save,
}
const PAGE_SIZE = 5
async function query(filterBy) {
  console.log('🔍 All bugs in database:', bugs.length)

  // הדפס את כל הbugs עם הlabels שלהם
  bugs.forEach((bug) => {
    console.log(`Bug ${bug._id}: "${bug.title}" - Labels:`, bug.labels)
  })

  console.log('🎯 Looking for labels:', filterBy.labels)

  let bugsToDisplay = bugs
  try {
    if (filterBy.title) {
      const regExp = new RegExp(filterBy.title, 'i')
      bugsToDisplay = bugsToDisplay.filter((bug) => regExp.test(bug.title))
    }

    if (filterBy.severity) {
      bugsToDisplay = bugsToDisplay.filter(
        (bug) => bug.severity >= filterBy.severity
      )
    }

    if (filterBy.sortBy) {
      bugsToDisplay = bugsToDisplay.sort((a, b) => {
        const fieldA = a[filterBy.sortBy]
        const fieldB = b[filterBy.sortBy]

        if (typeof fieldA === 'number' && typeof fieldB === 'number') {
          return fieldB - fieldA
        }

        if (typeof fieldA === 'string' && typeof fieldB === 'string') {
          return fieldA.toLowerCase().localeCompare(fieldB.toLowerCase())
        }
        if (filterBy.sortBy === 'createdAt') {
          return fieldA - fieldB
        }

        return 0
      })
    }
    if (filterBy.labels && filterBy.labels.length > 0) {
      bugsToDisplay = bugsToDisplay.filter((bug) => {
        return (
          bug.labels &&
          bug.labels.some((label) => filterBy.labels.includes(label))
        )
      })
    }

    if ('pageIdx' in filterBy) {
      const startIdx = filterBy.pageIdx * PAGE_SIZE // 0
      bugsToDisplay = bugsToDisplay.slice(startIdx, startIdx + PAGE_SIZE)
    }

    return bugsToDisplay
  } catch (err) {
    throw err
  }
}

async function getById(bugId) {
  const bug = bugs.find((bug) => bug._id === bugId)
  if (!bug) {
    loggerService.error(`Bug with ID ${bugId} not found`)
    throw 'Not Found!'
  }
  return bug
}

async function remove(bugId) {
  const idx = bugs.findIndex((bug) => bug._id === bugId)
  bugs.splice(idx, 1)
  return _saveBugs()
}
async function save(bugToSave) {
  if (bugToSave._id) {
    const idx = bugs.findIndex((bug) => bug._id === bugToSave._id)
    bugs.splice(idx, 1, bugToSave)
  } else {
    bugToSave._id = makeId()
    bugToSave.createdAt = Date.now()
    bugs.push(bugToSave)
  }
  await _saveBugs()
  return bugToSave
}
function _saveBugs() {
  return writeJsonFile('./data/bugs.json', bugs)
}
