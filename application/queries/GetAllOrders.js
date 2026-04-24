class GetAllOrders {
  constructor(orderRepo) {
    this.orderRepo = orderRepo;
  }

  execute() {
    return this.orderRepo.findAll();
  }
}

module.exports = GetAllOrders;