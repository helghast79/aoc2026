const fs = require("fs")
const objs = {}
fs.readFileSync("./input1.txt", "utf-8").split(/\r?\n/).map(line => {
    if(objs[line]){
        objs[line]+=1
    }else{
        objs[line]=1
    }
})
const repeats = Object.entries(objs).filter(obj=>obj[0]!== '').sort((a,b) => a[1] - b[1]).slice(0, 3)
let score = 0;
repeats.map(rep => {
    if(score === 0) score = parseInt(rep[0])
    else score *= parseInt(rep[0])
}) 
console.log(score)
