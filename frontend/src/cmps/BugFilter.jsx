import { useEffect, useRef, useState } from 'react'
import { debounce } from '../services/util.service'
import { useSearchParams } from 'react-router-dom'

export function BugFilter({ filterBy, onSetFilterBy, uniqueLabels }) {
  const [filterByToEdit, setFilterByToEdit] = useState(
    filterBy || {
      title: '',
      severity: '',
      sortBy: '',
      labels: [],
    }
  )
  const [searchParams, setSearchParams] = useSearchParams()
  const onSetFilterByDebounced = useRef(debounce(onSetFilterBy, 300)).current

  useEffect(() => {
    onSetFilterByDebounced(filterByToEdit)
    console.log(searchParams)
  }, [filterByToEdit])

  function handleChange({ target }) {
    const field = target.name
    let value = target.value
    switch (target.type) {
      case 'number':
      case 'range':
        value = +value || ''
        break

      case 'checkbox':
        value = target.checked
        break
      case 'select':
        value = target.value
        break

      default:
        break
    }
    setFilterByToEdit((prevFilter) => ({
      ...prevFilter,
      [field]: value,
    }))
    setSearchParams((prev) => {
      const params = new URLSearchParams(prev)
      params.set(field, value)
      return params
    })
  }
  function handleLabelsChange(e) {
    const selected = Array.from(
      e.target.selectedOptions,
      (option) => option.value
    )
    setFilterByToEdit((prev) => ({
      ...prev,
      labels: selected.join(','),
    }))
  }
  function onSubmitFilter(ev) {
    ev.preventDefault()
    onSetFilterBy(filterByToEdit)
  }

  const { title, severity, sortBy, labels } = filterByToEdit

  return (
    <section className='car-filter'>
      <h2>Filter Your Bugs</h2>
      <form onSubmit={onSubmitFilter}>
        <label htmlFor='txt'>Title: </label>
        <input
          value={title}
          onChange={handleChange}
          type='text'
          placeholder='By Title'
          id='title'
          name='title'
        />

        <label htmlFor='minSeverity'>Min Severity: </label>
        <input
          value={severity}
          onChange={handleChange}
          type='number'
          placeholder='By Min Severity'
          id='severity'
          name='severity'
        />
        <label htmlFor='sortBy'>Sort By: </label>
        <select
          value={sortBy || ''}
          onChange={handleChange}
          name='sortBy'
          id='sortBy'
        >
          <option value=''>No Sort</option>
          <option value='title'>Title</option>
          <option value='severity'>Severity</option>
          <option value='createdAt'>Created At</option>
        </select>
        <label htmlFor='labels'>Labels: </label>
        <select
          multiple
          value={filterByToEdit.labels || []}
          onChange={handleLabelsChange}
          name='labels'
          id='labels'
        >
          <option value='Frontend'>Frontend</option>
          <option value='Backend'>Backend</option>
          <option value='Bug'>Bug</option>
          <option value='Critical'>Critical</option>
        </select>
        <button>Set Filter</button>
      </form>
    </section>
  )
}
