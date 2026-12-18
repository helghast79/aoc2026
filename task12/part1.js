const fs = require('fs')

const EXPANSIONS = 8
const N = 0
const E = 1
const S = 2
const W = 3

const parts = fs.readFileSync('input1.txt', 'utf8').trim().split(/\n\s*\n/)
const rooms = Array.from({ length: parts.length / 3 }, (_, i) => ({
  id: parts[i * 3].match(/Room\s"([^"]+)"/)[1],
  template: parts[i * 3 + 1].split('\n'),
  plan: parts[i * 3 + 2].split('\n'),
}))
const byId = Object.fromEntries(rooms.map((r) => [r.id, r]))

class MinHeap {
  constructor() {
    this.items = []
  }
  get size() {
    return this.items.length
  }
  push(key, value) {
    const a = this.items
    a.push([key, value])
    for (let i = a.length - 1; i > 0; ) {
      const p = (i - 1) >> 1
      if (a[p][0] <= a[i][0]) break
      ;[a[p], a[i]] = [a[i], a[p]]
      i = p
    }
  }
  pop() {
    const a = this.items
    const top = a[0]
    const last = a.pop()
    if (a.length) {
      a[0] = last
      for (let i = 0; ; ) {
        const l = 2 * i + 1
        const r = l + 1
        let m = i
        if (l < a.length && a[l][0] < a[m][0]) m = l
        if (r < a.length && a[r][0] < a[m][0]) m = r
        if (m === i) break
        ;[a[m], a[i]] = [a[i], a[m]]
        i = m
      }
    }
    return top
  }
}

/** 4×4 mid-door distances inside one mundane plan. */
const mundaneDoors = (plan) => {
  const n = plan.length
  const doorAt = (side) => {
    for (let i = 0; i < n; i++) {
      const [y, x] =
        side === N ? [0, i] : side === S ? [n - 1, i] : side === W ? [i, 0] : [i, n - 1]
      if (plan[y][x] === '.') return [y, x]
    }
  }
  const doors = [N, E, S, W].map(doorAt)

  return doors.map(([sy, sx]) => {
    const dist = new Map([[sy * n + sx, 0]])
    const queue = [[sy, sx]]
    for (let qi = 0; qi < queue.length; qi++) {
      const [y, x] = queue[qi]
      const d = dist.get(y * n + x)
      for (const [ny, nx] of [
        [y + 1, x],
        [y - 1, x],
        [y, x + 1],
        [y, x - 1],
      ]) {
        if (plan[ny]?.[nx] !== '.' || dist.has(ny * n + nx)) continue
        dist.set(ny * n + nx, d + 1)
        queue.push([ny, nx])
      }
    }
    return doors.map(([y, x]) => {
      const d = dist.get(y * n + x)
      return d === undefined ? null : BigInt(d)
    })
  })
}

/** Lift every room's door table one recursive level via Dijkstra on the template. */
const expandDoors = (template, inner) => {
  const size = template.length
  const mid = size >> 1
  const node = (r, c, side) => (r * size + c) * 4 + side
  const delta = [
    [-1, 0],
    [0, 1],
    [1, 0],
    [0, -1],
  ]

  const edges = (v) => {
    const side = v % 4
    const cell = (v - side) / 4
    const r = Math.floor(cell / size)
    const c = cell % size
    const out = []
    const doors = inner.get(template[r][c])
    for (let s = 0; s < 4; s++) {
      if (s !== side && doors[side][s] !== null) out.push([node(r, c, s), doors[side][s]])
    }
    const [dr, dc] = delta[side]
    const nr = r + dr
    const nc = c + dc
    if (template[nr]?.[nc] !== undefined) out.push([node(nr, nc, (side + 2) % 4), 1n])
    return out
  }

  const ports = [
    node(0, mid, N),
    node(mid, size - 1, E),
    node(size - 1, mid, S),
    node(mid, 0, W),
  ]

  return ports.map((from) => {
    const dist = new Map([[from, 0n]])
    const heap = new MinHeap()
    heap.push(0n, from)
    while (heap.size) {
      const [d, v] = heap.pop()
      if (d > dist.get(v)) continue
      for (const [u, w] of edges(v)) {
        const nd = d + w
        if (!dist.has(u) || nd < dist.get(u)) {
          dist.set(u, nd)
          heap.push(nd, u)
        }
      }
    }
    return ports.map((p) => (dist.has(p) ? dist.get(p) : null))
  })
}

let doors = new Map(rooms.map((r) => [r.id, mundaneDoors(r.plan)]))
for (let i = 0; i <= EXPANSIONS; i++) {
  doors = new Map(rooms.map((r) => [r.id, expandDoors(byId[r.id].template, doors)]))
}

console.log(doors.get('T')[W][E].toString())
