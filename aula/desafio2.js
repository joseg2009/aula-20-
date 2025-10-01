let nomes = ["nome1", "nome2", "nome3", "nome4", "nome5" ]
let procura = prompt("qual nome voce deseja achar")

encontrado = false
for(let i = 0; i < nomes.length; i++){
    if (nomes[i]===procura) {
        encontrado = true
        break 
    }
}
if (encontrado===true) {
    alert("nome encontrado ")
} else {
    alert("nome não encontrado ")
}