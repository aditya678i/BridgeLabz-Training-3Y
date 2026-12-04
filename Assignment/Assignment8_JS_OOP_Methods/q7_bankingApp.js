// Q7: Banking Application (Private Fields + Error Handling)
class BankAccount {
  #balance;

  constructor(initialBalance = 0) {
    this.#balance = initialBalance;
  }

  deposit(amount) {
    if (amount <= 0) throw new Error('Deposit amount must be positive.');
    this.#balance += amount;
    console.log(`Deposited ₹${amount}. New Balance: ₹${this.#balance}`);
  }

  withdraw(amount) {
    if (amount <= 0) throw new Error('Withdrawal amount must be positive.');
    if (amount > this.#balance) {
      throw new Error(`Insufficient balance! Available: ₹${this.#balance}, Requested: ₹${amount}`);
    }
    this.#balance -= amount;
    console.log(`Withdrew ₹${amount}. Remaining Balance: ₹${this.#balance}`);
  }

  getBalance() {
    return this.#balance;
  }
}

const account = new BankAccount(1000);
console.log('Initial Balance: ₹' + account.getBalance());

// Valid deposit & withdrawal
account.deposit(500);
account.withdraw(300);

// Invalid withdrawal handled with try/catch
try {
  account.withdraw(5000);
} catch (error) {
  console.error('Transaction Failed:', error.message);
}
