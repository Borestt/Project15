const impostoGlobal = 0.10; // virou uma const

const meuCarrinho = { // virou uma const
    produtos: [],

    adicionarProduto(nome, preco) {
        const novoProduto = { nome, preco };
        this.produtos.push(novoProduto);
    },

    gerarRecibo() {
        const total = this.produtos.reduce( // substituimos o for com o Arrow Function
            (soma, produto) => soma + produto.preco,
            0
        );

        const totalComImposto = total + (total * impostoGlobal);

        return `Total da compra: R$ ${totalComImposto.toFixed(2)}`;
    }
};

// Exemplo de uso
meuCarrinho.adicionarProduto("Mouse", 50);
meuCarrinho.adicionarProduto("Teclado", 100);

console.log(meuCarrinho.gerarRecibo());