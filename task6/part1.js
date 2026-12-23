const fs = require('fs')

const inputTxt = fs.readFileSync('input1.txt', 'utf8').split(/\r?\n/)
//const inputTxt = ["7-8","6-9,8","1-4,6","5-7,6,2","9-2,4","3-1","8-3"]

const nodes = {}
let links = [] //{from: , to:}



for (const line of inputTxt) {
  const [from, to] = line.split('-')
  const toArray = to.split(',')
  
  nodes[from] ? nodes[from] += toArray.length : nodes[from] = toArray.length

  for (const to of toArray) {
    nodes[to] ? nodes[to] += 1 : nodes[to] = 1
    links.push({from, to})
  }
}

//sort nodes by value
const sortedNodes = Object.entries(nodes).sort((a, b) => parseInt(a[1]) - parseInt(b[1]))
const twoLinkNodes = sortedNodes.filter(node => node[1] === 2).map(node => node[0])
const threeLinkNodes = sortedNodes.filter(node => node[1] === 3).map(node => node[0])

//delete the links with 2 conections (corners)
twoLinkNodes.forEach( (node) => {
  links = links.filter(link => link.from !== node && link.to !== node)
})

//1º loop
//find all nodes that are connected to the threeLinkNodes not counting nodes on that layer
//2º loop
//find all nodes that are connected to the nodes on the previous layer not counting nodes on that layer or the previous layer
//3º - n loop
//keep finding nodes on the layer below until only 1 node is left

let olderPrevLayer = []
let prevLayer= threeLinkNodes
let nextLayer = []
//loop until nodesLayer has exactly 1 node
while(nextLayer.length !== 1) {

  for(let i = 0; i< 20; i++) {
    nextLayer = []
    links.map(link => {
      if(prevLayerincludes(link.from)) {
        //check if the link.to is not on that layer also
        let check1 = prevLayersome(node => node === link.to)
        let check2 = olderPrevLayer.some(node => node === link.to)
        if(!check1 && !check2) {
          nextLayer.push(link.to)
        }
      }else if(prevLayerincludes(link.to)) {
        let check1 = prevLayersome(node => node === link.from)
        let check2 = olderPrevLayer.some(node => node === link.from)
        if(!check1 && !check2) {
          nextLayer.push(link.from)
        }
      }
    })
    //remove duplicates from nodeslayer
    nextLayer = [...new Set(nextLayer)]
    olderPrevLayer = layerAbove
    prevLayer= nextLayer
  }
}


console.log(nextLayer[0])

