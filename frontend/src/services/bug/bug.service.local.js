import { utilService } from '../util.service.js'
import { storageService } from '../async-storage.service.js'

const BUG_KEY = 'bugDB'
_createBugs()

export const bugService = {
  query,
  get,
  remove,
  save,
  getEmptyBug,
  getDefaultFilter,
}

async function query(filterBy = {}) {
  var bugs = await storageService.query(BUG_KEY)

  // if (filterBy.txt) {
  //   const regExp = new RegExp(filterBy.txt, 'i')
  //   bugs = bugs.filter((bug) => regExp.test(bug.title))
  // }

  // if (filterBy.minSeverity) {
  //   bugs = bugs.filter((bug) => bug.severity >= filterBy.minSeverity)
  // }
  return bugs
}

function get(bugId) {
  return storageService.get(BUG_KEY, bugId)
}

function remove(bugId) {
  return storageService.remove(BUG_KEY, bugId)
}

function save(bug) {
  if (bug._id) {
    return storageService.put(BUG_KEY, bug)
  } else {
    return storageService.post(BUG_KEY, bug)
  }
}

function getEmptyBug(title = '', severity = '') {
  return { title, severity }
}

function getDefaultFilter() {
  return { txt: '', severity: '', sortBy: '', labels: [] }
}

function _createBugs() {
  let bugs = utilService.loadFromStorage(BUG_KEY) || []
  if (bugs.length) return

  bugs.push(_createBug('Not Sync - Local', 4))
  bugs.push(_createBug('Not Open - Local', 5))
  bugs.push(_createBug('Crash - Local', 5))
  bugs.push(_createBug('Styling - Local', 3))

  utilService.saveToStorage(BUG_KEY, bugs)
}

function _createBug(title, severity) {
  const bug = getEmptyBug(title, severity)
  bug._id = utilService.makeId()
  return bug
}
