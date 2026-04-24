class Order {
  constructor(id, items) {
    this.id = id;
    this.items = items;
  }

  getTotal() {
    return this.items.reduce((sum, item) => sum + item.price, 0);
  }
}

module.exports = Order;