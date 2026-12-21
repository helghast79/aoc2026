const keys = {
    1: number => parseInt(number.toString() + '1'),
    2: number => Math.floor(number / 2),
    3: number => parseInt(number.toString() + '3'),
    4: number => parseInt(number.toString().replaceAll('0', '7')),
    5: number => number.toString().length === 1 ? 0 : parseInt(number.toString().slice(0, -1)),
    6: number => parseInt(number.toString(8)),
    7: number => number * 7,
    8: number => number * 8,
    9: number => parseInt(number.toString().replaceAll('1', '9')),
}

const uniqueNumbers = new Set()

function keyPressSequence(fullKeyMap, prevValue) {
    //stoop criteria
    if(prevValue.toString().length > 4) return
    //stop criteria
    if (uniqueNumbers.has(prevValue)) return
    //add to unique numbers
    uniqueNumbers.add(prevValue)
    //iterate over all functions
    for (const fn of Object.values(fullKeyMap)) {
        keyPressSequence(fullKeyMap, fn(prevValue))
    }
}

keyPressSequence(keys, 0)

console.log(Array.from(uniqueNumbers).reduce((acc, curr) => acc + curr, 0))
