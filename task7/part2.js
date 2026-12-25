const fs = require('fs')

class Frac {
  constructor(n, d = 1n) {
    n = BigInt(n)
    d = BigInt(d)
    if (d < 0n) {
      n = -n
      d = -d
    }
    const g = Frac.gcd(n < 0n ? -n : n, d)
    this.n = n / g
    this.d = d / g
  }
  static gcd(a, b) {
    while (b) {
      const t = a % b
      a = b
      b = t
    }
    return a || 1n
  }
  add(o) {
    return new Frac(this.n * o.d + o.n * this.d, this.d * o.d)
  }
  sub(o) {
    return new Frac(this.n * o.d - o.n * this.d, this.d * o.d)
  }
  mul(o) {
    return new Frac(this.n * o.n, this.d * o.d)
  }
  div(o) {
    return new Frac(this.n * o.d, this.d * o.n)
  }
  isZero() {
    return this.n === 0n
  }
  toNumber() {
    return Number(this.n) / Number(this.d)
  }
}

const parseOffset = (text) => {
  const match = text.trim().match(/([+-])(\d+)/)
  return (match[1] === '-' ? -1 : 1) * Number(match[2])
}

const rows = []
for (const line of fs.readFileSync('input1.txt', 'utf8').trim().split(/\r?\n/)) {
  let match
  if ((match = line.match(/^(.*) is at (.*),(.*)$/))) {
    rows.push({
      c: new Map([[match[1], new Frac(1)]]),
      x: new Frac(match[2]),
      y: new Frac(match[3]),
    })
  } else if ((match = line.match(/^(.*) is (.*),(.*) from (.*)$/))) {
    rows.push({
      c: new Map([
        [match[1], new Frac(1)],
        [match[4], new Frac(-1)],
      ]),
      x: new Frac(parseOffset(match[2])),
      y: new Frac(parseOffset(match[3])),
    })
  } else if ((match = line.match(/^(.*) is between (.*) and (.*)$/))) {
    const c = new Map()
    const add = (name, value) => c.set(name, (c.get(name) || new Frac(0)).add(value))
    add(match[1], new Frac(2))
    add(match[2].trim(), new Frac(-1))
    add(match[3].trim(), new Frac(-1))
    rows.push({ c, x: new Frac(0), y: new Frac(0) })
  }
}

const subtract = (row, pivot, factor) => {
  for (const [name, value] of pivot.c) {
    const next = (row.c.get(name) || new Frac(0)).sub(factor.mul(value))
    if (next.isZero()) row.c.delete(name)
    else row.c.set(name, next)
  }
  row.x = row.x.sub(factor.mul(pivot.x))
  row.y = row.y.sub(factor.mul(pivot.y))
}

const pivots = []
for (const row of rows) {
  let reduced = true
  while (reduced) {
    reduced = false
    for (const pivot of pivots) {
      if (!row.c.has(pivot.name)) continue
      subtract(row, pivot, row.c.get(pivot.name).div(pivot.c.get(pivot.name)))
      reduced = true
      break
    }
  }

  if (row.c.size === 0) {
    if (!row.x.isZero() || !row.y.isZero()) throw new Error('contradictory clues')
    continue
  }

  const name = [...row.c.keys()].sort()[0]
  const scale = row.c.get(name)
  for (const [key, value] of [...row.c]) row.c.set(key, value.div(scale))
  row.x = row.x.div(scale)
  row.y = row.y.div(scale)

  for (const pivot of pivots) {
    if (!pivot.c.has(name)) continue
    subtract(pivot, row, pivot.c.get(name))
  }

  pivots.push({ name, c: row.c, x: row.x, y: row.y })
}

const xPivot = pivots.find((pivot) => pivot.c.size === 1 && pivot.c.has('X'))
if (!xPivot) throw new Error('X is not uniquely determined')

console.log(`${xPivot.x.toNumber()},${xPivot.y.toNumber()}`)
