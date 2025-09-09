// script.js

// Função para buscar o fato em inglês
async function buscarFatoEmIngles() {
    const url = 'https://uselessfacts.jsph.pl/api/v2/facts/random';
    const resposta = await fetch(url);
    if (!resposta.ok) {
        throw new Error(`Erro ao buscar o fato: ${resposta.status}`);
    }
    const dados = await resposta.json();
    return dados.text;
}

// Função para traduzir o texto
async function traduzirTexto(texto) {
    // API de tradução MyMemory
    const urlTraducao = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(texto)}&langpair=en|pt`;
    const resposta = await fetch(urlTraducao);
    if (!resposta.ok) {
        throw new Error(`Erro ao traduzir: ${resposta.status}`);
    }
    const dados = await resposta.json();
    return dados.responseData.translatedText;
}

// Função principal para buscar e exibir o fato traduzido
async function obterFatoInutil() {
    const elementoFato = document.getElementById('fato-inutil');
    elementoFato.textContent = 'Carregando...';
    elementoFato.style.color = '#007bff';

    try {
        const fatoEmIngles = await buscarFatoEmIngles();
        const fatoEmPortugues = await traduzirTexto(fatoEmIngles);

        elementoFato.textContent = fatoEmPortugues;
        elementoFato.style.color = '#6c757d'; 
    } catch (erro) {
        console.error('Ocorreu um erro:', erro);
        elementoFato.textContent = 'Não foi possível carregar o fato traduzido. Tente novamente mais tarde.';
        elementoFato.style.color = '#dc3545';
    }
}

// Adiciona um "listener" de evento ao botão
document.getElementById('btn-gerar').addEventListener('click', obterFatoInutil);
