export abstract class DioAccount {
  private name: string
  private readonly accountNumber: number
  balance: number = 100
  private status: boolean = true

  constructor(name: string, accountNumber: number){
    this.name = name
    this.accountNumber = accountNumber
  }

  setName = (name: string): void => {
    this.name = name
    console.log('Nome alterado com sucesso!')
  }

  getName = (): string => {
    return this.name
  }

  deposit = (value: number): void => {
    if(this.validateStatus()){
      this.addBalance(value)
      console.log(`Deposito realizado!`)
      this.getBalance()
    }
  }

  withdraw = (value: number): void => {
    if(this.validateStatus()){
      if(this.balance >= value){
        this.balance -= value
        console.log(`Saque realizado!`)
        this.getBalance()
      } else{
        throw new Error('Saque inválido.')
      }
    }
  }

  getBalance = (): void => {
    console.log(`Saldo atual: ${this.balance}`)
  }

  protected addBalance = (value: number): void => {
    this.balance += value
  }

  protected validateStatus = (): boolean => {
    if (this.status) {
      return this.status
    }

    throw new Error('Conta inválida')
  }
}
