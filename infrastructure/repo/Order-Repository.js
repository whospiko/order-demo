class OrderRepository {
  constructor() {
    this.db = [];
  }

  save(order) {
    this.db.push(order);
    console.log("Order saved");
  }

  findById(id) {
    return this.db.find(o => o.id === id);
  }

  findAll() {
    return this.db;
  }
}

module.exports = OrderRepository;