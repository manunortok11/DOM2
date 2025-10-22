

var elemento
elemento = document.getElementById("titulo")
//alert(elemento)

function mudarTitulo(){
    var titulo
    titulo = document.getElementById("titulo")
    titulo.innerHTML="Alterando o titulo via js"

}

function mudarEstilo(){
    var titulo
    titulo=document.getElementById("titulo")
    titulo.style.color="#00008B"
    titulo.style.backgroundColor="#B0E0E6"
    titulo.style.fontSize="68px"
    
}

function destacar(){
    var titulo=document.getElementById("titulo")
    titulo.classList.add("destacado")

}


function remover(){
    var titulo=document.getElementById("titulo")
    titulo.classList.remove("destacado")
}

function alternar(){
    var titulo=document.getElementById("titulo")
    titulo.classList.toggle("destacado")
}

function adicionartexto(){
    var novo
    novo=document.createElement("p")
    novo.id="paragrafo"
    novo.innerText="Novo parágrafo criado com JS"

    var div=document.getElementById("container")
    div.appendChild(novo)
}

function removertexto(){
    var p=document.getElementById("paragrafo")
    if(p)
    {
        p.remove()
    }else{
        alert("Não há texto para remover")
    }
}