const verificar = document.querySelector("#verificar")
verificar.addEventListener("click", function (){
    
    let senha1 = document.getElementById('senha1').value
    console.log(senha1)
    let senha2 = document.getElementById('senha2').value
    console.log(senha2)
    const resultado = document.getElementById("resultado")
    
    if (senha1== senha2){
        console.log("Igual")
        resultado.innerHTML =  "Confirmação concluída!"
    
    }
    
    else{
        console.log("Diferente")
        resultado.innerHTML =  "Senhas  diferentes"
    }
    
})

// Mudar tamanho

const texto =  document.getElementById("texto")
const aumentar =  document.getElementById("aumentar")
const diminuir =  document.getElementById("diminuir")

let tamanho = 16

aumentar.addEventListener("click", function() {

    tamanho += 2
    texto.style.fontSize = tamanho + "px"
})
diminuir.addEventListener("click", function() {

    tamanho -= 2
    texto.style.fontSize = tamanho + "px"
})

// Mudar cor

const cor = document.getElementById("cor")
const fundo = document.getElementById("fundo")

cor.addEventListener("click",  function(){

    let cores = ["red", "blue", "green", "yellow", "pink", "orange", "purple", "white"]
    let randomico = Math.floor(Math.random() *  cores.length)

    fundo.style.backgroundColor = cores[randomico]
})