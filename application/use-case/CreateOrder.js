const Order = require("../../domain/Order.js");
const Uuid = require("../../utils/Uuid");

class CreateOrder {
  constructor(orderRepo) {
    this.orderRepo = orderRepo;
  }

  execute(data) {
    const order = new Order(Uuid.create(), data.items);

    this.orderRepo.save(order);

    return order;
  }
}

module.exports = CreateOrder;