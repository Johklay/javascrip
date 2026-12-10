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

//let despesas: number[] = []

//function adicionarDespesa(valor: number) {
//    despesas.push(valor)
//}

///////////////////////////////////////////////////////////////////////////////////////////

//UNION TYPES 


//CODIGO MAIS LONGO 

// function somar(num1: number | string, num2: number | string) {
//     let num1Sanitized: number 
//     let num2Sanitized: number


//     if(typeof num1 === 'string') {
//         num1Sanitized = parseFloat(num1)
//     }else {
//         num1Sanitized = num1
//     }

//     if(typeof num2 === 'string') {
//         num2Sanitized =parseFloat(num2)
//     }else {
//         num2Sanitized = num2
//     }

//     return num1Sanitized + num2Sanitized
// }

// console.log(somar("10", 5));

//CODIGO SIMPLIFICADO

// function somar(num1: number | string, num2: number | string) {
//     let num1Sanitized: number = typeof num1 === 'string' ? parseFloat(num1) : num1
//     let num2Sanitized: number = typeof num2 === 'string' ? parseFloat(num2) : num2

//     return num1Sanitized + num2Sanitized

// }

// console.log(somar(10, 5))

////////////////////////////////////////////////////////////////////////////////////////////////////

//LITERAL TYPES

type PaymentStatus = "pendente" | "pago" | "cancelado"

let status: PaymentStatus = "pago"