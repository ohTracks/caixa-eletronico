class bankAccount {

  #balanceValue;
  constructor() {
    this.#balanceValue = 0;
  }

  //methods
  deposit(value){
    this.#balanceValue += value;
  }

  withdraw(value) {
    this.#balanceValue -= value;
  }

  isBalanceSufficient(value) {
    return value <= this.#balanceValue;
  }

  get balanceValue() {
    return this.#balanceValue;
  }
}

class AutomatedTellerMachine {
    constructor(account){
        this.account = account;
    }
    deposit() {
        // get input value
        const depositValue = parseFloat(document.getElementById("depositValue").value);
        
        // add value to balance
        this.account.deposit(depositValue);

        this.showBalance(this.account.balanceValue);

    }

    showBalance(balanceValue){
        document.getElementById("balanceValue").textContent = `Balance: $ ${balanceValue}`;
    }
}

const account = new bankAccount();
const atm = new AutomatedTellerMachine(account);