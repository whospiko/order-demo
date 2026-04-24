class OrderPresenter {
  static toResponse(order) {
    return {
      id: order.id,
      total: order.getTotal(),
      items: order.items.map(item => ({
        name: item.name,
        price: item.price
      }))
    };
  }

  static toList(orders) {
    return orders.map(order => this.toResponse(order));
  }
}

module.exports = OrderPresenter;