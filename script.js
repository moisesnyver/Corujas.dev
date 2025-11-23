document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.querySelector('input[type="text"]');
    const cardContainer = document.querySelector('.card-container');
    let allData = [];

    // Função para renderizar os cards na tela
    function renderizarDados(dadosParaRenderizar) {
        cardContainer.innerHTML = '';
        if (dadosParaRenderizar.length === 0) {
            cardContainer.innerHTML = '<p style="color: white; font-size: 1.2rem;">Nenhum fato sobre corujas encontrado para a sua busca.</p>';
            return;
        }
        dadosParaRenderizar.forEach(item => {
            const card = document.createElement('article');
            card.classList.add('card');
            card.innerHTML = `
                <img src="${item.imagem}" alt="Imagem de uma coruja sobre ${item.nome}">
                <h2>${item.nome}</h2>
                <p>${item.descrição}</p>
                <a href="${item.link}" target="_blank">Saiba mais</a>
            `;
            cardContainer.appendChild(card);
        });
    }

    // Função para filtrar os dados com base no termo de busca
    function filtrarDados(termo) {
        const termoLowerCase = termo.toLowerCase();
        const dadosFiltrados = allData.filter(item =>
            item.nome.toLowerCase().includes(termoLowerCase) ||
            item.descrição.toLowerCase().includes(termoLowerCase)
        );
        renderizarDados(dadosFiltrados);
    }

    // Carregar os dados do data.json e renderizar tudo inicialmente
    fetch('data.json')
        .then(response => {
            if (!response.ok) {
                throw new Error('Erro na rede: ' + response.statusText);
            }
            return response.json();
        })
        .then(data => {
            allData = data;
            renderizarDados(allData); // Renderiza todos os dados ao carregar a página
        })
        .catch(error => {
            console.error('Erro ao carregar os dados:', error);
            cardContainer.innerHTML = '<p style="color: red; font-size: 1.2rem;">Não foi possível carregar os fatos sobre corujas. Tente novamente mais tarde.</p>';
        });

    // Adicionar evento de 'input' para busca em tempo real
    searchInput.addEventListener('input', (e) => {
        const termo = e.target.value;
        if (termo.trim() === '') {
            renderizarDados(allData); // Se a busca está vazia, mostra todos os cards
        } else {
            filtrarDados(termo);
        }
    });
});