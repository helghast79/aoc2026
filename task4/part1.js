const fs = require('fs')

const inputTxt = fs.readFileSync('input1.txt', 'utf8').trim().split(/\r?\n/)
//const inputTxt = ["rgbrgbrgbr","?rv","o??v???y","??bg?v??","??b?????","???"] // 3+2+5+4+1+1 = 16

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

let total = 0
for (const line of inputTxt) {
  total += minInstructions(line)
}

console.log(total)
