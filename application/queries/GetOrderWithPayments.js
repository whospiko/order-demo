class GetOrderWithPayments {
  constructor(orderRepo, paymentRepo) {
    this.orderRepo = orderRepo;
    this.paymentRepo = paymentRepo;
  }

  execute(orderId) {
    const order = this.orderRepo.findById(orderId);

    if (!order) {
      throw new Error("Order not found");
    }

    const payments = this.paymentRepo.findByOrderId(orderId);

    return {
      order,
      payments
    };
  }
}

module.exports = GetOrderWithPayments;