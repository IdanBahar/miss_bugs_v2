import { bugService } from '../services/bug'
import { showSuccessMsg, showErrorMsg } from '../services/event-bus.service.js'
import { BugList } from '../cmps/BugList.jsx'
import { useState } from 'react'
import { useEffect } from 'react'
import { BugFilter } from '../cmps/BugFilter.jsx'

export function BugIndex() {
  const [bugs, setBugs] = useState([])
  const [filterBy, setFilterBy] = useState(bugService.getDefaultFilter())

  useEffect(() => {
    loadBugs()
  }, [filterBy])

  async function loadBugs() {
    try {
      const bugs = await bugService.query(filterBy)
      setBugs(bugs)
    } catch (err) {
      console.log('Error from loadBugs ->', err)
      showErrorMsg('Cannot load bugs')
    }
  }

  async function onRemoveBug(bugId) {
    console.log('🧪 CLICKED onRemoveBug, bugId:', bugId)

    try {
      await bugService.remove(bugId)
      console.log('Deleted Succesfully!')
      setBugs((prevBugs) => prevBugs.filter((bug) => bug._id !== bugId))
      showSuccessMsg('Bug removed')
    } catch (err) {
      console.log('Error from onRemoveBug ->', err)
      showErrorMsg('Cannot remove bug')
    }
  }

  async function onAddBug() {
    const bug = {
      title: prompt('Bug title?'),
      severity: +prompt('Bug severity?'),
    }
    try {
      const savedBug = await bugService.save(bug)
      setBugs((prevBugs) => [...prevBugs, savedBug])
      showSuccessMsg('Bug added')
    } catch (err) {
      console.log('Error from onAddBug ->', err)
      showErrorMsg('Cannot add bug')
    }
  }

  async function onEditBug(bug) {
    const title = prompt('New title?', bug.title)
    const severity = +prompt('New severity?', bug.severity)
    const bugToSave = { ...bug, title, severity }
    try {
      const savedBug = await bugService.save(bugToSave)
      console.log('Updated Bug:', savedBug)
      setBugs((prevBugs) =>
        prevBugs.map((currBug) =>
          currBug._id === savedBug._id ? savedBug : currBug
        )
      )
      showSuccessMsg('Bug updated')
    } catch (err) {
      console.log('Error from onEditBug ->', err)
      showErrorMsg('Cannot update bug')
    }
  }
  function onChangePageIdx(pageIdx) {
    if (pageIdx < 0) return
    setFilterBy((prevFilter) => ({ ...prevFilter, pageIdx }))
  }

  const { pageIdx, ...restOfFilter } = filterBy
  const isPaging = pageIdx !== undefined

  function onSetFilterBy(filterBy) {
    setFilterBy((prevFilter) => ({ ...prevFilter, ...filterBy }))
  }
  return (
    <main className='main-layout'>
      <div className='car-pagination'>
        <label>
          {' '}
          Use paging
          <input
            type='checkbox'
            checked={isPaging}
            onChange={() => onChangePageIdx(isPaging ? undefined : 0)}
          />
        </label>
        {isPaging && (
          <>
            <button onClick={() => onChangePageIdx(pageIdx - 1)}>-</button>
            <span>{pageIdx + 1}</span>
            <button onClick={() => onChangePageIdx(pageIdx + 1)}>+</button>
          </>
        )}
      </div>
      <h3>Bugs App</h3>
      <main>
        <BugFilter filterBy={restOfFilter} onSetFilterBy={onSetFilterBy} />
        <button onClick={onAddBug}>Add Bug ⛐</button>
        <BugList bugs={bugs} onRemoveBug={onRemoveBug} onEditBug={onEditBug} />
      </main>
    </main>
  )
}
