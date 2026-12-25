const fs = require('fs')

const inputTxt = fs.readFileSync('input1.txt', 'utf8').split(/\r?\n/)

const map = new Map()
const relativePositions = []

for(const line of inputTxt) {
    //test if line sets a point specifically
    const match = line.match(/^(.*)\sis\sat\s(.*),(.*)$/)
    if(match){
        map.set(match[1], [match[2], match[3]])
    }else{
        relativePositions.push(line)
    }
}

while(!map.get('SHOVEL')){
    
    for(const line of relativePositions) {
        
        const matchFrom = line.match(/^(.*)\sis\s(.*),(.*)from\s(.*)$/)
        const matchBetween = line.match(/^(.*)\sis\sbetween\s(.*)\sand\s(.*)$/)
        
        if(matchFrom){
            const point = matchFrom[1]
            const vector = [matchFrom[2].trim(), matchFrom[3].trim()]
            const from = matchFrom[4]
            
            if(map.get(from)){
                
                vectorGexX = vector[0].match(/(\+|-)(\d+)/)
                vectorGexY = vector[1].match(/(\+|-)(\d+)/)
                const newPointX = parseInt(map.get(from)[0]) + parseInt(vectorGexX[2])*(vectorGexX[1] === '-' ? -1 : 1)
                const newPointY = parseInt(map.get(from)[1]) + parseInt(vectorGexY[2])*(vectorGexY[1] === '-' ? -1 : 1)
                
                map.set(point, [newPointX, newPointY])  
                relativePositions.splice(relativePositions.indexOf(line), 1)
               
            }
        }else if(matchBetween){
            const point = matchBetween[1]
            const point2 = map.get(matchBetween[2].trim())
            const point3 = map.get(matchBetween[3].trim())
            
            if(point2 && point3){
                const pointX =  (parseInt(point2[0]) + parseInt(point3[0]))/2
                const pointY =  (parseInt(point2[1]) + parseInt(point3[1]))/2
                
                map.set(point, [pointX, pointY])
                relativePositions.splice(relativePositions.indexOf(line), 1)
               
            }
        }
    }
}

console.log(map.get('SHOVEL').toString().replaceAll(/\s/g,''))