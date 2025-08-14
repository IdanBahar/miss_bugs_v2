console.log('Hi')

async function onGetBugs() {
  const elBugList = document.querySelector('pre')

  const res = await fetch('/api/bug')
  const bugs = await res.json()

  elBugList.innerHTML = JSON.stringify(bugs, null, 4)
}
