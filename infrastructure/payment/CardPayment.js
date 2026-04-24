const PaymentStrategy = require("./PaymentStrategy");

class CardPayment extends PaymentStrategy {
  pay(amount) {
    console.log(`Paid $${amount} with CARD`);
    return { method: "card", success: true, transactionId: "CARD123" };
  }
}

module.exports = CardPayment;