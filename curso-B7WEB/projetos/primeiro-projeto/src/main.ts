//MAIS UTILIZADO

// type Produto = {
//     nome: string;
//     descricao?: string;
//     preco: number;
//     EmEstoque: boolean;
// }

// let produtos: Produto [] = [
//     {nome: 'Teclado Legal', preco: 30, EmEstoque: true},
//     {nome: 'Mouse top', preco: 30, EmEstoque: false}
// ]

// console.log(produtos)


///////////////////////////////////////////////////////////////////////////////////////

// interface Produto {
//     nome: string;
//     descricao?: string;
//     preco: number;
//     EmEstoque: boolean
// }

// interface ProdutoComDesconto extends Produto {
//     desconto: number 
// }


// let produtos: ProdutoComDesconto[] = [
//     {nome: 'Teclado Legal', preco: 30, EmEstoque: true, desconto:10},
//     {nome: 'Mouse top', preco: 30, EmEstoque: false, desconto:0}
// ]

// console.log(produtos)

/////////////////////////////////////////////////////////////////////////////////

//FUNÇÕES TIPADAS

// function somar(num1: number, num2: number) {
//     return num1 + num2 
// }

// console.log(somar(10, 15))

let despesas: number[] = []

function adicionarDespesa(valor: number) {
    despesas.push(valor)
}