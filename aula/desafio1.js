let numInt = [3,8,12,5,6,10,7,2,9,14]
let par = []
let inpar = []

for(let i = 0; i <numInt.length;i++){
    if (numInt[i] % 2 === 0) {
        par.push(numInt[i])
    } else {
        inpar.push(numInt[i])
    }
    
}

console.log("numero "+numInt)
console.log("numero par " + par)
console.log("numero impar "+inpar)