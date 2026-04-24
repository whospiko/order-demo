const PaymentStrategy = require("./PaymentStrategy");

class KHQRPayment extends PaymentStrategy {
  pay(amount) {
    console.log(`Paid $${amount} with KHQR`);
    return { method: "khqr", success: true, transactionId: "KHQR456" };
  }
}

module.exports = KHQRPayment;