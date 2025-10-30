// 1. Armazenando os elementos HTML em variáveis
const itemInput = document.getElementById('item-novo');
const quantidadeInput = document.getElementById('quantidade-item');
const localInput = document.getElementById('local-compra');
const dataInput = document.getElementById('data-compra');
const adicionarBtn = document.getElementById('adicionar-btn');
const listaCompras = document.getElementById('lista-de-compras');

// ----------------------------------------------------
// Função para remover um item
// ----------------------------------------------------
function removerItem(event) {
    // 1. event.currentTarget é o botão "X" clicado
    const botaoClicado = event.currentTarget;
    
    // 2. .parentNode "sobe" um nível na hierarquia. 
    // O pai do botão é o <li>, que é o item que queremos remover.
    const itemLi = botaoClicado.parentNode;
    
    // 3. Remove o elemento <li> do HTML.
    itemLi.remove();
}


// ----------------------------------------------------
// Função principal para adicionar um item
// ----------------------------------------------------
function adicionarItem() {
    // 1. Captura dos valores
    const textoItem = itemInput.value.trim();
    const quantidade = quantidadeInput.value || 1; 
    const local = localInput.value.trim() || 'Não Informado';
    
    let data;
    if (dataInput.value) {
        data = dataInput.value;
    } else {
        data = new Date().toLocaleDateString('pt-BR');
    }

    // 2. Validação: Apenas adiciona se o nome do item não estiver vazio
    if (textoItem === "") {
        alert("🚨 O nome do item é obrigatório!");
        itemInput.focus();
        return; 
    }

    // 3. Cria o elemento <li>
    const novoLi = document.createElement('li');

    // 4. Define o conteúdo do <li> usando .innerHTML (incluindo o botão de remoção)
    novoLi.innerHTML = `
        <span class="quantidade">${quantidade}x</span>
        <span class="nome-item">${textoItem}</span>
        <span class="local-data">
            (Em: ${local} | Data: ${data})
        </span>
        <button class="remover-btn">X</button>
    `;
    
    // 5. Encontra o botão que acabamos de criar dentro deste novo <li>
    const botaoRemover = novoLi.querySelector('.remover-btn');
    
    // 6. Adiciona o Ouvinte: Diz ao novo botão para executar a função 'removerItem' ao ser clicado
    botaoRemover.addEventListener('click', removerItem);

    // 7. Anexa o novo <li> ao <ul> principal
    listaCompras.appendChild(novoLi);

    // 8. Limpa e prepara para o próximo item
    itemInput.value = '';
    quantidadeInput.value = 1; 
    itemInput.focus(); 
}

// 9. O Ouvinte do Botão Adicionar
adicionarBtn.addEventListener('click', adicionarItem);