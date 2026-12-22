import { CompanyAccount } from './class/CompanyAccount'
import { PeopleAccount } from './class/PeopleAccount'
import { ChallengeAccount } from './class/ChallengeAccount'

// Pitoco é o nome de um gato ;)
const pitocoAccount: PeopleAccount = new PeopleAccount(1, 'Pitoco', 245)
pitocoAccount.getBalance()
console.log()

pitocoAccount.deposit(90) // Deposito OK
pitocoAccount.withdraw(45) // Saque OK
// Teste se vai permitir sacar um valor maior que o saldo
// pitocoAccount.withdraw(245)
console.log("---------------------------------------")

const sherexAccount: CompanyAccount = new CompanyAccount('SHEREX', 64)
sherexAccount.getBalance()
sherexAccount.getLoan(500)
console.log("---------------------------------------")

const desafio: ChallengeAccount = new ChallengeAccount('DESAFIO', 1)
desafio.getBalance()
desafio.deposit(100)
