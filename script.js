let totalGeral = 0;
let listaItens = "";

function adicionarProduto(){

    let produtoSelecionado = document.querySelector("input[name='produto']:checked");
    let quantidade = document.getElementById("quantidade").value;


    if(!produtoSelecionado){
        alert("Selecione um produto!");
        return;
    }

    if(!quantidade || quantidade <= 0){
        alert("Digite uma quantidade válida!");
        return;
    }

    let nomeProduto;
    let precoProduto;

    switch(produtoSelecionado.value){
        case "100":
            nomeProduto = "Cachorro Quente";
            precoProduto = 8.5;
            break;
        case "101":
            nomeProduto = "Bauru Simples";
            precoProduto = 6.5;
            break;
        case "102":
            nomeProduto = "Bauru com Ovo";
            precoProduto = 7.5;
            break;
        case "103":
            nomeProduto = "Hambúrguer";
            precoProduto = 10;
            break;
        case "104":
            nomeProduto = "X-Burguer";
            precoProduto = 13;
            break;
        case "105":
            nomeProduto = "Refrigerante";
            precoProduto = 4.5;
            break;
    }

    let total = precoProduto * quantidade;
    totalGeral += total;


    listaItens += `${nomeProduto} - ${quantidade}x = R$ ${total.toFixed(2)}\n`;


    document.getElementById("lista").textContent = listaItens;
    document.getElementById("total").textContent = `Total: R$ ${totalGeral.toFixed(2)}`;
}

function finalizarCompra(){
    if(totalGeral === 0){
        alert("Carrinho vazio!");
        return;
    }
    alert("Compra finalizada! Total: R$ " + totalGeral.toFixed(2));

    totalGeral = 0;
    listaItens = "";
    document.getElementById("lista").textContent = "";
    document.getElementById("total").textContent = "";
}