import Axios from 'axios'

let axios = Axios.create({
  withCredentials: true,
})
const BASE_URL = '//localhost:3030/api/bug/'

export const bugService = {
  query,
  getById,
  save,
  remove,
  getDefaultFilter,
}

async function query(filterBy = {}) {
  try {
    console.log('filterBy:', filterBy)
    let { data: bugs } = await axios.get(BASE_URL, { params: filterBy })
    return bugs
  } catch (err) {
    console.log('err:', err)
    throw err
  }
}
async function getById(bugId) {
  const res = await axios.get(BASE_URL + bugId)
  return res.data
}
async function remove(bugId) {
  const res = await axios.delete(BASE_URL + bugId)
  return res.data
}
async function save(bugToSave) {
  let url = BASE_URL
  if (bugToSave._id) {
    const { data: savedBug } = await axios.put(url + bugToSave._id, bugToSave)
    return savedBug
  } else {
    const { data: savedBug } = await axios.post(url, bugToSave)
    return savedBug
  }
}

function getDefaultFilter() {
  return { title: '', severity: '', sortBy: '' }
}
