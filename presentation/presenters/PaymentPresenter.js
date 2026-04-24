class PaymentPresenter {
  static toResponse(payment) {
    return {
      id: payment.id,
      orderId: payment.orderId,
      amount: payment.amount,
      status: payment.status,
      transactionId: payment.transactionId
    };
  }

  static toList(payments) {
    return payments.map(payment => this.toResponse(payment));
  }
}

module.exports = PaymentPresenter;