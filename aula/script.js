//criando o array
let frutas = ["maça","banana"]
console.log("frutas: " + frutas)


//adicionado um elemento
frutas.push("laranja")
console.log("fruta:"+frutas)


//removendo o ultimo elemento
frutas.pop()
console.log("frutas:" + frutas)


//inserir dados na primeira posição
frutas.unshift("abacaxi")
console.log("frutas:" + frutas)


//tirtando dados da primeira posição 
frutas.shift()
console.log("frutas:" + frutas)



let filaCantina = ["Enzo", "Bruno","Brayan","daniel"]
//removendo o enzo
filaCantina.shift()
filaCantina.push("gabriel")
//estrutura de repetição 
for(let i = 0; i <filaCantina.length; i++){
    console.log( "atendimento" , filaCantina[i])
}



let notas = [10, 5, 0, 2, 7, 5]
let soma = 0
for(let i =0; i < notas.length; i++){
    //soma = soma + notas[i]
    soma += notas[i]
}

let media = soma/notas.length
console.log("Media:" + media)
