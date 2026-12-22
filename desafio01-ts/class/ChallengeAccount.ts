import { DioAccount } from "./DioAccount"

export class ChallengeAccount extends DioAccount {
    constructor(name: string, accountNumber: number){
    super(name, accountNumber)
  }

  protected addBalance = (value: number): void => {
    this.balance += (value + 10)
  }
}