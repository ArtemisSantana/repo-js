/* Guarde o nome, a idade, a informação de que o participante é ou não estudante e o endereço. Use
null para o endereço ainda não informado. Exiba os quatro valores e use typeof para mostrar os tipos
dos três primeiros */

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

/* Um aluno comprou 2 sanduíches de R$ 8 cada e 3 sucos de R$ 4 cada. Ele pagou com R$ 30. Guarde
preços e quantidades em variáveis e calcule o total e o troco. Confira se o programa mostra R$ 28 de
total e R$ 2 de troco. */

const dinheiro_cliente = 30;

let quantidade_sanduiches = 2;
let quantidade_sucos = 3;

const preco_sanduiches = 8;
const preco_sucos = 4;

const total_pagar_sanduiches = quantidade_sanduiches * preco_sanduiches;

const total_pagar_sucos = quantidade_sucos * preco_sucos;

const total_pagar = total_pagar_sanduiches + total_pagar_sucos;

console.log("o valor é", total_pagar );

const troco = dinheiro_cliente - total_pagar;

console.log("seu troco é", troco );

/* Guarde duas notas e calcule a média. Se ela for maior ou igual a 7, exiba “Aluno aprovado”. Caso
contrário, exiba “Aluno em recuperação”. Mostre a média junto com a mensagem. Teste com as notas
6 e 8 e depois com 6 e 7. */

const nota1 = 7;

const nota2 = 2;

const media = (nota1 + nota2) / 2;

console.log(media);

/* Um torneio aceita participantes de até 18 anos, inclusive. Guarde a idade de uma pessoa e informe se
ela pode participar. Teste com 17, 18 e 19 anos. Confira o resultado para quem tem exatamente 18
anos */

const idade_participante = 17;

const idade_necessaria = 18;

if (idade_participante < idade_necessaria) {
    console.log("Você não tem a idade necessaria");
} else {
    console.log("Você tem a idade necessaria")
}

/* Uma turma encomendou 25 camisetas. Guarde a quantidade pedida e a entregue. Use === para
mostrar se são iguais e !== para mostrar se há diferença. Se houver diferença, exiba “Conferir
entrega”. Caso contrário, exiba “Pedido completo”. */

const camisetas_pedidas = 25;
const entregue = 30;

if (camisetas_pedidas === entregue) {
    console.log("Pedido entregue")
} else {
    console.log("Conferir entregua")
}

/* Duas turmas precisam formar duplas dentro da própria sala. Use % e && para verificar se as duas têm
quantidades pares de alunos. Informe se todos conseguem formar duplas ou se sobra alguém em pelo
menos uma turma. Teste com 20 e 24 alunos e depois com 20 e 23. */

const turma1 = 20;
const turma2 = 23;

if (turma1 % 2 === 0 && turma2 % 2 === 0) {
    console.log("As duas turmas são pares, todos conseguem fazer duplas")
} else {
    console.log("As turmas são ímpar, nem todos conseguem fazer duplas")
}
