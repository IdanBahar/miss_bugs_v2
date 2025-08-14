import { log } from 'console'
import fs from 'fs'

function demoSync() {
  const contents = fs.readFileSync('data/data.txt', 'utf8')
  console.log(contents)
}
// demoSync()
function demoAsync() {
  fs.readFile('data/data.txt', 'utf8', (err, contents) => {
    if (err) return console.log('Cannot read file')
    console.log(contents)
  })

  console.log('after calling readFile')
}
// demoAsync()
const bugs = readJsonFile('data/bugs.json')
console.log(bugs)

function readJsonFile(path) {
  const json = fs.readFileSync(path, 'utf8')
  const data = JSON.parse(json)
  return data
}
