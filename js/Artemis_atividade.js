

// ==================================================
// 1. VARIÁVEIS, TIPOS E OPERADORES
// ==================================================


const nome = "Ana";
let idade = 18;
const estudante = true;
const endereco = null;

console.log(nome);
console.log(idade);
console.log(estudante);
console.log(endereco);

console.log(typeof nome);
console.log(typeof idade);
console.log(typeof estudante);

const soma = 10 + 5;
const subtracao = 10 - 5;
const multiplicacao = 10 * 5;
const divisao = 10 / 5;

console.log (soma, subtracao, multiplicacao, divisao);

console.log(idade >= 18);
console.log( idade === 18);
console.log (idade !== 20);

const nota = 7;

if (nota >= 7) {
    console.log("Aluno aprovado");
} else {
    console.log("Aluno em recuperação");
}

for (let numero = 1; numero < 11; numero++) {
    console.log("Artemis", numero );
}

const num1 = 4;
const num2 = 4;

if (num1 % 2 === 0 && num2 % 2 === 0) {
    console.log("Os números são pares")
} else {
     console.log("O número é ímpar")
}

const nume1 = 5;
const nume2 = 10;
const condicao = 2;

/* 1 - soma
 * 2 - subtração
 * 3 - multiplicação 
 * 4 - divisão
 */

function calculadora(nume1, nume2, condicao) {
    if (condicao === 4, nume2 === 0) {
        return "Indefinido";
    }

    if (condicao === 1) {
        return nume1 + nume2;
    } 
     
    if (condicao === 2) {
        return nume1 - nume2; 
    } 
    
    if (condicao === 3) { 
        return nume1 * nume2;
    } 
    
    else {
        return nume1 / nume2;
    }      
}


/* se valor <= 1000 -> 15%
 * se valor > 1000 e <= 20000 -> 20%
 * se valor > 20000 -> 25%
 */ 

function calcule_imposto(valor1) {
   if (valor1 <= 1000) {
    return valor1 * 0.15;
   }

   if (valor1 > 1000 && valor1 <= 20000) {
    return valor1 * 0.2;
   }

   if (valor1 > 20000) {
    return valor1 * 0.25;
   }
}

const frutas = ["maça", "banana", "laranja", "morango"];

console.log(frutas[0]);
console.log(frutas.length);

frutas.push("uva");
console.log(frutas);

frutas.forEach(function (fruta) {
    if (fruta === "uva") {
         console.log(frutas.indexOf("uva"));
    }
});

const estoque = ["caderno", "lápis", "borracha", "caderno", "caneta"];
let produtoBuscado = "caderno";

console.log(estoque.length);

estoque.push("caderno", "régua")
console.log("quantidade atualizada", estoque.length);

let quantidade = 0;
let cont = 0;
const posicoes = [];

estoque.forEach(function (produto) {

  const posicao = estoque.indexOf(produto, cont);

  if (produto === produtoBuscado) {
    quantidade++;
    posicoes.push(posicao);
  }
  cont = posicao + 1;
});

console.log(posicoes)

    if ( posicoes.length === 0)
        console.log("produto não encontrado.");

const carro ={
    marca: "mercedes",
    cor: "preto",
    ano: 2026,
    valor: 1000000,
};

console.log(carro.marca);
console.log(carro.cor);
console.log(carro.ano);
console.log(carro.valor);

const animal = {
 nome: "Thor",
 especie: "Cachorro"
};

console.log(animal.nome);

const livro = {
 titulo: "O Pequeno Príncipe",
 autor: "Antoine de Saint-Exupéry",
 paginas: 96
};

console.log(livro.titulo);
console.log(livro.paginas);

const produto = {
 nome: "Caderno",
 preco: 15,
 quantidade: 8,
};

console.log(produto.nome);
console.log(produto.quantidade);

const filme = {
    titulo: "até o último homem",
    genero: "guerra",
    ano: 2016,
}

console.log(filme.titulo);
console.log(filme.genero);
console.log(filme.ano);

const aluno1 = {
    nome: "Artemis",
    idade: 19,
    curso: "programação",
}
const aluno2 = {
    nome: "Ray",
    idade: 19,
    curso:"administração",
}

console.log(aluno1.nome);
console.log(aluno2.idade);
console.log(aluno1.curso);
console.log(aluno2.curso);

const cidade = {
 nome: "Recife",
 estado: "Pernambuco"
};

console.log(cidade.nome);

const celular = {
 marca: "Samsung",
 modelo: "Galaxy A55",
 armazenamento: 128
};

console.log("Marca:", celular.marca);
console.log("modelo:", celular.modelo);
console.log("armazenamento:", celular.armazenamento);

const jogo = {
 titulo: "Minecraft",
 plataforma: "PC",
 disponivel: true,
};

console.log(jogo.titulo);
console.log(jogo.disponivel);

const pedido = {
 item: "Suco",
 precoUnitario: 6,
 quantidade: 3
};

console.log(pedido.item);
console.log(pedido.precoUnitario * quantidade);

const matricula = {
    aluno: "Artemis",
    curso: "informática",
    turno: "noite",
}

console.log(matricula.aluno, "está matriculado no curso de", matricula.curso, "no turno da", matricula.turno);