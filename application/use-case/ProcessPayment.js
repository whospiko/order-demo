const Payment = require("../../domain/Payment.js");
const PaymentFactory = require("../../infrastructure/payment/PaymentFactory");
const Uuid = require("../../utils/Uuid");

class ProcessPayment {
  constructor(paymentRepo) {
    this.paymentRepo = paymentRepo;
  }

  execute(order, method) {
    const payment = new Payment(Uuid.create(), order.id, order.getTotal());

    const strategy = PaymentFactory.create(method);

    const result = strategy.pay(payment.amount);

    payment.transactionId = result.transactionId;

    if (result.success) {
      payment.markSuccess(result.transactionId);
    } else {
      payment.markFailed();
    }

    payment.changeMethod(result.method);

    this.paymentRepo.save(payment);

    return payment;
  }
}

module.exports = ProcessPayment;