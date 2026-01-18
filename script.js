function verificar(){  
    var nacao = document.getElementById('nacao')
    var res = document.getElementById('res')
    var ver = String(nacao.value)
    var foto = document.getElementById('imagem')
    foto.style.border = "6px solid black"


    if (ver == ""){
        window.alert("Erro Digite um País")
    }
    else if(ver == "Brasil"){
        
        res.innerHTML = `Sua Nacionalidade é do: ${ver} <br>`
        document.body.style.background = "green"
        foto.src = "fotos/br.jpg"
    }
    else if(ver == "Estados Unidos"){
        res.innerHTML = `Sua Nacionalidade é do: ${ver} <br>`
        document.body.style.background = "blue"
        foto.src = "fotos/US.jpg"
    }
    else if (ver == "Japao"){
        res.innerHTML = `Sua Nacionalidade é do: ${ver} <br>`
        document.body.style.background = "red"
        foto.src = "fotos/Jp.jpg"
    }
    else if( ver == "China"){
        res.innerHTML = `Sua Nacionalidade é do: ${ver} <br>`
        document.body.style.background = "yellow"
        foto.src = "fotos/ch.jpg"
    }
    else if(ver == "Paraguai"){
        res.innerHTML = `Sua Nacionalidade é do: ${ver}<br> `
        document.body.style.background = "lightblue"
        foto.src = "fotos/pr.jpg"
    }
    else{
        window.alert("Erro não temos esse país no momento")
    }
    res.appendChild(foto)

}