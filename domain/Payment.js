class Payment {
  #method = "cash"

  constructor(id, orderId, amount) {
    this.id = id;
    this.orderId = orderId;
    this.amount = amount;
    this.status = "pending";
    this.transactionId = null;
  }

  markSuccess(txId) {
    this.status = "success";
    this.transactionId = txId;
  }

  markFailed() {
    this.status = "failed";
  }

  changeMethod(method) {
    this.#method = method;
  }
}

module.exports = Payment;