import { DioAccount } from "./DioAccount"

export class CompanyAccount extends DioAccount {
  private debt: number = 0
  constructor(name: string, accountNumber: number){
    super(name, accountNumber)

  }

  getLoan = (value: number): void => {
    if(this.validateStatus()){
      this.debt += value
      this.addBalance(value)
      console.log('Empréstimo realizado!')
      this.getDebt()
      this.getBalance()
    }
  }

  getDebt = (): void => {
    console.log(`Divida: ${this.debt}`)
  }
  
}
