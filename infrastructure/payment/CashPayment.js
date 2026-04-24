const PaymentStrategy = require("./PaymentStrategy");

class CashPayment extends PaymentStrategy {
  pay(amount) {
    console.log(`Paid $${amount} with Cash`);
    return { method: "cash", success: true, transactionId: null };
  }
}

module.exports = CashPayment;