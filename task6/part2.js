const fs = require('fs')

const inputTxt = fs.readFileSync('input1.txt', 'utf8').trim().split(/\r?\n/)

const graph = new Map()
const link = (a, b) => {
  if (!graph.has(a)) graph.set(a, new Set())
  graph.get(a).add(b)
}

for (const line of inputTxt) {
  const [from, rest] = line.split('-')
  for (const to of rest.split(',')) {
    link(from, to)
    link(to, from)
  }
}

const n = Math.round(Math.sqrt(graph.size))
const corner = [...graph.keys()].find((id) => graph.get(id).size === 2)
const pos = new Map([[corner, [0, 0]]])

// Walk one outer edge from the chosen corner.
let prev = corner
let cur = [...graph.get(corner)][0]
pos.set(cur, [1, 0])
for (let x = 2; x < n; x++) {
  const next = [...graph.get(cur)].find((id) => !pos.has(id) && graph.get(id).size <= 3)
  pos.set(next, [x, 0])
  prev = cur
  cur = next
}

// Fill each next row: the unused neighbor below the light above.
for (let y = 1; y < n; y++) {
  for (let x = 0; x < n; x++) {
    const above = [...pos.entries()].find(([, p]) => p[0] === x && p[1] === y - 1)[0]
    const below = [...graph.get(above)].find((id) => !pos.has(id))
    pos.set(below, [x, y])
  }
}

const anchors = {
  1: [47, 30],
  2: [29, 59],
  3: [56, 35],
}

const orientations = []
for (const swap of [false, true]) {
  for (const sx of [1, -1]) {
    for (const sy of [1, -1]) {
      orientations.push(([x, y]) => {
        const a = swap ? y : x
        const b = swap ? x : y
        return [sx * a, sy * b]
      })
    }
  }
}

let answer = null
for (const orient of orientations) {
  const place = (id) => {
    const [x, y] = orient(pos.get(String(id)))
    const [ax, ay] = orient(pos.get('1'))
    return [x + anchors[1][0] - ax, y + anchors[1][1] - ay]
  }

  const matches = [2, 3].every((id) => {
    const [x, y] = place(id)
    return x === anchors[id][0] && y === anchors[id][1]
  })

  if (matches) {
    answer = place(2026)
    break
  }
}

if (!answer) throw new Error('No orientation matched the anchor lights')
console.log(answer.join(','))
