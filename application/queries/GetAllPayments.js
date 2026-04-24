class GetAllPayments {
  constructor(paymentRepo) {
    this.paymentRepo = paymentRepo;
  }

  execute() {
    return this.paymentRepo.findAll();
  }
}

module.exports = GetAllPayments;