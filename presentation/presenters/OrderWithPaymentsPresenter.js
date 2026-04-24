const OrderPresenter = require("./OrderPresenter");
const PaymentPresenter = require("./PaymentPresenter");

class OrderWithPaymentsPresenter {
  static toResponse(order, payments) {
    return {
      order: OrderPresenter.toResponse(order),
      payments: PaymentPresenter.toList(payments)
    };
  }
}

module.exports = OrderWithPaymentsPresenter;