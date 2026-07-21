// TIPOS PRIMITIVOS
// A anotação ":" define o tipo da variável. O TypeScript valida isso em tempo de compilação.
let b: string = 'b';
let n: number = 2; // TS não separa int, float ou double. Tudo é "number".
let x: boolean = true; // Aceita apenas true ou false.

// UNION TYPES (|)
// Indica que a variável aceita mais de um tipo específico, limitando as opções.
let m: string | number = 2;
m = 'Cauã'; // Válido, pois 'string' faz parte da união.
// m = true; // ERRO: boolean não está na declaração.

// Convenção: Nomes de interfaces usam PascalCase (ex: Person, UserRole).
interface Person {
    name: string;
    age: number;
    profession?: string; // O "?" torna esta propriedade opcional.
}

// O objeto abaixo é obrigado a respeitar o contrato da interface Person.
const person: Person = {
    name: 'Cauã Silva',
    age: 22,
    profession: 'Tech Lead'
};

const otherPerson: Person = {
    name: 'Gian Jamariqueli',
    age: 23,
    profession: 'Suporte de TI WMS Jr.'
};

const typeUser = {
    admin: 'Seja bem vindo Administrador',
    support: 'Seja bem vindo Suporte',
    viewer: 'Você pode apenas visualizar'
};

// TIPAGEM RECOMENDADA:
// Em vez de receber uma "string" qualquer, obrigamos a função a aceitar
// apenas as chaves que realmente existem no objeto typeUser.
function validateUser(user: keyof typeof typeUser) {
    // Acessa o objeto usando a chave validada.
    console.log(typeUser[user]);
}

validateUser('admin');   // Válido
validateUser('support'); // Válido
// validateUser('hacker'); // ERRO: O TS bloqueia antes mesmo de rodar.

const num: number = 15;

// CONDICIONAIS
if (num > 15) {
    console.log('Num é maior que 15');
} else if (num === 15) { // Dica: Use "===" (igualdade estrita) em vez de "=="
    console.log('Num é igual a 15');
} else {
    console.log('Num é menor que 15');
}

// LOOP FOR (Ideal para quando você sabe a quantidade de repetições)
// 1) inicialização; 2) condição; 3) incremento
for (let i = 0; i <= 5; i += 2) {
    console.log(`For loop: ${i}`); // Saída: 0, 2, 4
}

// LOOP WHILE (Ideal para repetições baseadas em uma condição)
let nm = 1;
while (nm < 6) {
    console.log(`While loop: ${nm}`); // Saída: 1, 2, 3, 4, 5
    nm++; // ESSE INCREMENTO É CRUCIAL para evitar loops infinitos.
}

// SINTAXE DE ARRAYS (As duas formas são válidas)
const array: Array<number> = [1, 2, 3, 4, 5];
const stringArray: string[] = ['a', 'b', 'c'];

console.log('Primeiro item do array de números:', array[0]);
console.log('Tamanho do array de strings:', stringArray.length);

// MANIPULANDO O ARRAY
console.log('Array original:', array);

array.push(6); // push(): Adiciona um elemento no FINAL do array.
console.log('Após push(6):', array);

array.pop(); // pop(): Remove o ÚLTIMO elemento do array.
console.log('Após pop():', array);

// BUSCA E ITERAÇÃO
// find(): Retorna o PRIMEIRO elemento que satisfaça a condição.
const searchNum = array.find(numero => numero === 4);
console.log('Resultado do find(4):', searchNum);

// forEach(): Serve apenas para EXECUTAR UMA AÇÃO para cada item. Não retorna nada.
console.log('Executando forEach:');
array.forEach(numero => {
    if (numero > 2 && numero % 2 === 0) {
        console.log(numero * 2);
    }
});

// map(): Serve para TRANSFORMAR o array. Ele percorre os itens e RETORNA UM NOVO ARRAY.
// Dica: Evite usar map() apenas para dar console.log. Use forEach para isso.
const arrayMultiplicado = array.map(numero => {
    if (numero > 2 && numero % 2 === 0) {
        return numero * 4;
    }
    return numero; // Retorna o número original se não cair no if
});
console.log('Novo array gerado pelo map():', arrayMultiplicado);

// Classes e Tipos

class User {
    // PROPRIEDADES DA CLASSE
    name: string;
    age: number;

    // CONSTRUTOR
    // É a função chamada automaticamente quando você faz "new User(...)".
    // Serve para receber os dados iniciais e popular as propriedades acima.
    constructor(name: string, age: number) {
        this.name = name; // "this.name" é a propriedade; "name" é o parâmetro recebido.
        this.age = age;
    }

    // MÉTODOS (Ações que o objeto pode fazer)
    // O uso de Arrow Function "() => {}" aqui garante que a palavra "this"
    // sempre aponte para a classe, evitando bugs de escopo clássicos do JS.
    showName = () => {
        console.log(`O nome do usuário é: ${this.name}`);
    }
}

// INSTANCIANDO (Criando um objeto a partir da classe)
const myUser:User = new User('Cauã', 22);

// USANDO A INSTÂNCIA
myUser.showName(); // Saída: O nome do usuário é: Cauã
console.log(myUser.age); // Saída: 22

// Abstração, Herança, Polimorfismo

// Dio Banking

//name, accountNumber
//depositar, sacar

abstract class Account {
    // PROPRIEDADES
    name: string;
    accountNumber: number;
    balance: number = 0; // Valor padrão: toda conta começa com saldo zero.

    // CONSTRUTOR
    // Configura os dados iniciais obrigatórios quando uma classe filha é criada.
    constructor(name: string, accountNumber: number) {
        this.name = name;
        this.accountNumber = accountNumber;
    }

    // MÉTODOS
    // Ações que qualquer conta (seja PeopleAccount ou Admin) poderá executar.
    deposit = () => {
        console.log('Você depositou');
        // Exemplo prático futuro: this.balance += valor;
    }

    withdraw = () => {
        console.log('Você sacou');
        // Exemplo prático futuro: this.balance -= valor;
    }

    getBalance = () => {
        console.log(`Saldo atual: ${this.balance}`);
    }
}

// PeopleAccount herda de Account
class PeopleAccount extends Account {
    // Propriedade exclusiva desta classe filha
    doc_id: number;

    constructor(doc_id: number, name: string, accountNumber: number) {
        // SUPER: Chama o construtor da classe pai (Account)
        // É OBRIGATÓRIO chamar o super() antes de usar o "this" na classe filha.
        super(name, accountNumber); 
        
        // Agora inicializamos a propriedade específica desta classe
        this.doc_id = doc_id;
    }
}

class Admin extends Account {
    // A classe Admin pode ter o construtor exatamente igual ao do pai
    // ou adicionar coisas novas. Neste caso, ela só repassa os dados.
    constructor(name: string, accountNumber: number) {
        super(name, accountNumber);
    }

    // A classe filha pode ter métodos exclusivos que outras contas não têm
    getAdminDashboard = () => {
        console.log(`Acessando painel de administração da conta ${this.accountNumber}`);
    }
}

// 1. TESTANDO A CONTA FÍSICA (PeopleAccount)
const peopleAccount: PeopleAccount = new PeopleAccount(1, 'Cauã', 10);
console.log('--- CONTA PESSOAL ---');
console.log(peopleAccount);
peopleAccount.deposit();
peopleAccount.getBalance();

console.log('\n'); // Apenas para pular uma linha no console

// 2. TESTANDO A CONTA ADMIN (Admin)
const adminAccount: Admin = new Admin('Cauã Silva - Admin', 999);
console.log('--- CONTA ADMIN ---');
console.log(adminAccount);
adminAccount.withdraw();
adminAccount.getAdminDashboard(); // Método exclusivo do Admin

// 3. O QUE ACONTECERIA SE TENTÁSSEMOS INSTANCIAR A CLASSE ABSTRATA?
// const account: Account = new Account('João', 28);
// ^ ERRO DE COMPILAÇÃO: "Cannot create an instance of an abstract class."
// O TypeScript nos protege de criar uma conta genérica sem tipo definido.

// import { DioAccount } from './class/DioAccount';
import { Admin } from './class/AdminAccount';
import { CompanyAccount } from './class/CompanyAccount';
import { PeopleAccount } from './class/PeopleAccount';

// 1. TESTANDO A CONTA FÍSICA (PeopleAccount)
const peopleAccount: PeopleAccount = new PeopleAccount(1, 'Cauã', 10);
console.log('--- CONTA PESSOAL ---');
console.log(peopleAccount);
peopleAccount.deposit();
peopleAccount.getBalance();
peopleAccount.setName('Cauã Silva');
console.log(peopleAccount);
console.log(peopleAccount.getName());

peopleAccount.deposit()

console.log('\n'); // Apenas para pular uma linha no console

// 2. TESTANDO A CONTA ADMIN (Admin)
const adminAccount: Admin = new Admin('Cauã Silva - Admin', 999);
console.log('--- CONTA ADMIN ---');
console.log(adminAccount);
adminAccount.withdraw();
adminAccount.getAdminDashboard(); // Método exclusivo do Admin

console.log('\n');

const companyAccount : CompanyAccount = new CompanyAccount('DIO', 21);
console.log('--- CONTA DA COMPANHIA ---');
console.log(companyAccount)
companyAccount.deposit();
console.log(companyAccount.getAccountNumber())
// companyAccount.accountNumber = 11

// 3. O QUE ACONTECERIA SE TENTÁSSEMOS INSTANCIAR A CLASSE ABSTRATA?
// const account: Account = new Account('João', 28);
// ^ ERRO DE COMPILAÇÃO: "Cannot create an instance of an abstract class."
// O TypeScript nos protege de criar uma conta genérica sem tipo definido.

export abstract class DioAccount {
    // PROPRIEDADES
    private name: string;
    private readonly accountNumber: number;
    balance: number = 0; // Valor padrão: toda conta começa com saldo zero.
    private status: boolean = true;
    // CONSTRUTOR
    // Configura os dados iniciais obrigatórios quando uma classe filha é criada.
    constructor(name: string, accountNumber: number) {
        this.name = name;
        this.accountNumber = accountNumber;
    }

    public setName = (name: string): void =>{
        this.name =  name
        console.log('Nome alterado com sucesso')
    }

    getName = (): string =>{
        return this.name
    }

    getAccountNumber = (): number =>{
        return this.accountNumber
    }

    // setAccountNumber = () =>{
    //     this.accountNumber = 23
    // }

    // MÉTODOS
    // Ações que qualquer conta (seja PeopleAccount ou Admin) poderá executar.
     public deposit = (): void => {
        if(this.validateStatus()){
            console.log('Você depositou')
        }
        // Exemplo prático futuro: this.balance += valor;
    }

    withdraw = (): void => {
        console.log('Você sacou');
        // Exemplo prático futuro: this.balance -= valor;
    }

    getBalance = ():void => {
        console.log(`Saldo atual: ${this.balance}`);
        
    }

    private validateStatus = (): boolean =>{
        if(this.status){
            return this.status
        }

        throw new Error('Conta inativa')
    }
}

import { DioAccount } from "./DioAccount";

export class CompanyAccount extends DioAccount{
    constructor(name: string, accountNumber: number){
        super(name, accountNumber);
    }

    getLoan = (): void =>{
        console.log('Você fez um empréstimo')
    }

    deposit = ():void =>{
        console.log('A empresa depositou')
    }
}
import { DioAccount } from "./DioAccount";


export class PeopleAccount extends DioAccount {
    // Propriedade exclusiva desta classe filha
    doc_id: number;

    constructor(doc_id: number, name: string, accountNumber: number) {
        // SUPER: Chama o construtor da classe pai (Account)
        // É OBRIGATÓRIO chamar o super() antes de usar o "this" na classe filha.
        super(name, accountNumber); 
        
        // Agora inicializamos a propriedade específica desta classe
        this.doc_id = doc_id;
    }
}


