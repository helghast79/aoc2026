const fs = require('fs')

const inputTxt = fs.readFileSync('input1.txt', 'utf8').trim()
const keyWaypoints = "roygbv"
let waypoint = 'r' //start waypoint

const walk = (currentWaypoint, targetWaypoint) => {
    const currentIndex = keyWaypoints.indexOf(currentWaypoint)
    const targetIndex = keyWaypoints.indexOf(targetWaypoint)
  
    if (currentIndex < targetIndex) {
        return targetIndex - currentIndex
    } else if (currentIndex > targetIndex) {
        return ((keyWaypoints.length - 1) - currentIndex) + (targetIndex + 1)
    } else { // = targetIndex
        return keyWaypoints.length
    }
}

let totalSteps = 0
for(const char of inputTxt) {
    const steps = walk(waypoint, char)
    totalSteps += steps
    waypoint = char
}

console.log('-->', totalSteps)
