class BankAccount {
  constructor(balance = 0) {
    this.balance = balance;
  }

  getBalance() {
    return this.balance;
  }

  deposit(amount) {
    if (amount > 0) {
      this.balance += amount;
    }
  }

  withdraw(amount) {
    if (amount <= 0) {
      return;
    }

    if (amount > this.balance) {
      console.log("Недостатньо коштів на рахунку");

      return;
    }

    this.balance -= amount;
  }
}

const account1 = new BankAccount(1000);

console.log("Початковий баланс:", account1.getBalance());

account1.deposit(500);

console.log("Після поповнення:", account1.getBalance());

account1.withdraw(200);

console.log("Після зняття:", account1.getBalance());
