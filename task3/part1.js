const fs = require('fs')

const inputTxt = fs.readFileSync('input1.txt', 'utf8').trim().split(/\r?\n/)

//const t1 = ["#...#",".....","..#.#",".....","#.#.#"] // 2
//const t2 = ["#.#.#",".....","#.#.#",".....","#.#.#"] // 5
//const t3 = ["#####","#####","#####","#####","#####"] // 30

const cols = inputTxt[0].length
const rows = inputTxt.length

//save for each line of the inputTxt array the index of each tree '#'
const treePosMap = []
inputTxt.forEach((line, i) => {
    treePosMap[i]  = []
    for(let j=0; j<cols; j++) {
        if(line[j] === '#') treePosMap[i].push(j)
    }
    
})
let totalSquares = 0
//min square is 2x2,max square is cols x cols
for(let k=1; k<=cols; k++) {
    for(let i=0; i<rows-k; i++) { //go to the last row minus the square size
        if(!treePosMap[i].length) continue //row is empty
        
        for(const treeCol of treePosMap[i]) {
            //break if treeCol + k is out of bounds
            if(treeCol + k > cols - 1) continue //-1 because of the zero indexing
            //condition for square to be valid
            if(treePosMap[i].indexOf(treeCol + k) !== -1 && //corner on the same line
                treePosMap[i+k].indexOf(treeCol) !== -1 && //1º corner on the next line
                treePosMap[i+k].indexOf(treeCol + k) !== -1) { //2º corner on the next line
                    totalSquares++
                }   
        }
    }

}

console.log(totalSquares)
