const fs = require('fs')

const inputTxt = fs.readFileSync('input1.txt', 'utf8').trim().split(/\r?\n/)

//const t1 = ["..#....","....#..",".#....#","...#...","#....#.","..#....","....#.."] // 6
//const t2 = ["#.###",".##.#","##.##",".#.#.",".##.#"] // 5
//const t3 = ["#######","#######","#######","#######","#######","#######","#######"] // 196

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
            //when r = 0, the square is not rotated
            for(let r=0; r<k; r++) {
                if(treePosMap[i+r].indexOf(treeCol - r + k) !== -1 && //top right corner rotated r tile down
                    treePosMap[i+k].indexOf(treeCol + k - (2*r)) !== -1 && //bottom right corner rotated r tile to the left
                    treePosMap[i+k-r].indexOf(treeCol - r) !== -1 ) { //bottom left corner rotated r tile up
                        totalSquares++
                }
            }
        }
    }

}

console.log(totalSquares)
