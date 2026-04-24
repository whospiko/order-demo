const CardPayment = require("./CardPayment");
const KHQRPayment = require("./KHQRPayment");
const CashPayment = require("./CashPayment");

class PaymentFactory {
  static create(method) {
    switch (method) {
      case "card":
        return new CardPayment();
      case "khqr":
        return new KHQRPayment();
      case "cash":
        return new CashPayment();
      default:
        throw new Error("Unsupported payment method");
    }
  }
}

module.exports = PaymentFactory;