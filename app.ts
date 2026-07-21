import { PeopleAccount} from './class/PeopleAccount.js'
import { CompanyAccount } from './class/CompanyAccount.js';
import { Admin} from './class/AdminAccount.js'
import { BonusAccount} from './class/BonusAccount.js'

console.log('--- 1. TESTANDO CONTA PESSOAL ---');
const peopleAccount = new PeopleAccount(48779669878, 'Lucas Quirino', 1)
console.log(`Nome: ${peopleAccount.getName()}`)
peopleAccount.deposit(100);
peopleAccount.withdraw(20);
peopleAccount.getBalance();

console.log('\n --- 2. TESTANDO CONTA EMPRESARIAL ---');
const companyAccount = new CompanyAccount(55879645000106 ,'DIO Tech',1);
console.log(`Empresa: ${companyAccount.getName()}`);
companyAccount.deposit(500);
companyAccount.getLoan(1000);
companyAccount.withdraw(200);
companyAccount.getBalance();

console.log('\n --- 3. TESTANDO CONTA ADMIN (Admin) ---');
const adminAccount = new Admin('AdmVinicius', 999);
console.log(`Adminstrador: ${adminAccount.getName()}`);
adminAccount.deposit(300);
adminAccount.getAdminDashboard();
adminAccount.withdraw(30);
adminAccount.getBalance();

console.log('\n --- 4. TESTANDO CONTA BÔNUS (BonusAccount) ---');
const bonusAccount = new BonusAccount('Lucas Quirino',30)
console.log(`Titular: ${bonusAccount.getName()}`);
bonusAccount.deposit(100); //deposita 100 + 10 de bônus = 110
bonusAccount.withdraw(40);
bonusAccount.getBalance();