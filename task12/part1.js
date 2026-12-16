const fs = require('fs')
const data = fs.readFileSync(`input1.txt`, 'utf8')
// Parse the input into rules and updates
const map = data.trim().split('\n') // Split file content by lines
const regexp = /Room\s\"[.]\"/g;
const rooms = [...data.matchAll(regexp)]
console.log(rooms[0])
