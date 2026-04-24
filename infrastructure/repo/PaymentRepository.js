class PaymentRepository {
  constructor() {
    this.db = [];
  }

  save(payment) {
    this.db.push(payment);
    console.log("Payment saved");
  }

  findAll() {
    return this.db;
  }

  findByOrderId(orderId) {
    return this.db.filter(p => p.orderId === orderId);
  }
}

module.exports = PaymentRepository;