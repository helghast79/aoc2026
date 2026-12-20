const fs = require('fs')

const inputTxt = fs.readFileSync('input1.txt', 'utf8').trim().replace(/\r?\n/g, '')
//const inputTxt = "rro???g?g?????r???????g???yy?v?o???vb?g???y??v?or????r?o????????r??v?r"

const minInstructions = (line) => {
  for (let p = 1; p <= line.length; p++) {
    const slot = Array(p).fill(null)
    let ok = true
    for (let i = 0; i < line.length; i++) {
      if (line[i] === '?') continue
      const r = i % p
      if (slot[r] === null) slot[r] = line[i]
      else if (slot[r] !== line[i]) {
        ok = false
        break
      }
    }
    if (ok) return p
  }
}

console.log(minInstructions(inputTxt))
