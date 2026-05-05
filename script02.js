//Nomes Próprios: Dado um array de nomes em minúsculo, use .map() para retornar todos com a primeira letra maiúscula.

const nome = ["jailson","luana","guilherme","giovanni"]
let nomeSeparados = ""
nome.forEach(separaNomes)

function separaNomes(nome){
   nomeSeparados += ((nome.charAt(0)).toUpperCase()) + nome.slice(1) + "\n"
}
//let nomeManipulado = nomeSeparados.charAt(0)
console.log(nomeSeparados)