const fs = require('fs')

const inputTxt = fs.readFileSync('input1.txt', 'utf8').trim()
const keyWaypoints = "roygbv"
//count the number of each letter in the input
const letterCount = {}
for(const letter of inputTxt) {
    if(letterCount[letter]) {
        letterCount[letter]++
    } else {
        letterCount[letter] = 1
    }
}
//since input has all letters, we just need to subtract 1 for each change in the letter
let totalSteps = (Object.values(letterCount).reduce((acc, curr) => acc + curr*6, 0)) - (keyWaypoints.length - 1)
console.log('-->', totalSteps)

