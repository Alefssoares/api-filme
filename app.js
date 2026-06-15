function buscarFilme() {
    let filme = document.getElementById('input-filme').value
    apiGet(filme)
}

async function apiGet(filme) {
    let dados = await fetch(`https://www.omdbapi.com/?apikey=31b184c8&t=${filme}`)
    let resposta = await dados.json()
    apresentarDados(resposta)
}

function apresentarDados(resposta) {
    document.getElementById('poster').src = resposta.Poster
    document.getElementById('titulo').innerHTML = resposta.Title
    document.getElementById('descricao').innerHTML = resposta.Plot
}
