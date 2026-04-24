const {OrderRepository} = require("./infrastructure/repo/Order-Repository");
const PaymentRepository = require("./infrastructure/repo/PaymentRepository");
const GetAllOrders = require("./application/queries/GetAllOrders");
const GetAllPayments = require("./application/queries/GetAllPayments");
const GetOrderWithPayments = require("./application/queries/GetOrderWithPayments");
const CreateOrder = require("./application/use-case/CreateOrder");
const ProcessPayment = require("./application/use-case/processPayment");
const OrderPresenter = require("./presentation/presenters/OrderPresenter");
const PaymentPresenter = require("./presentation/presenters/PaymentPresenter");
const OrderWithPaymentsPresenter = require("./presentation/presenters/OrderWithPaymentsPresenter");

// repo
const orderRepo = new OrderRepository();
const paymentRepo = new PaymentRepository();

// services
const getAllOrders = new GetAllOrders(orderRepo);
const getAllPayments = new GetAllPayments(paymentRepo);
const getOrderWithPayments = new GetOrderWithPayments(orderRepo, paymentRepo);
const createOrder = new CreateOrder(orderRepo);
const processPayment = new ProcessPayment(paymentRepo);

const order1 = createOrder.execute({
  items: [
    { name: "Book", price: 10 },
    { name: "Pen", price: 5 }
  ]
});
const order2 = createOrder.execute({
  items: [
    { name: "Book", price: 10 },
    { name: "Pen", price: 5 }
  ]
});

const payment1 = processPayment.execute(order1, "khqr");
const payment2 = processPayment.execute(order2, "cash");

console.log(JSON.stringify(orderRepo.db, null, 2))


// // ALL ORDERS
// const orders = getAllOrders.execute();
// console.log("ALL ORDERS:");
// console.log(JSON.stringify(OrderPresenter.toList(orders), null, 2));
//
// // ALL PAYMENTS
// const payments = getAllPayments.execute();
// console.log("ALL PAYMENTS:");
// console.log(JSON.stringify(PaymentPresenter.toList(payments), null, 2));
//
// // ORDER WITH PAYMENTS
// const result = getOrderWithPayments.execute(order.id);
// console.log("ORDER WITH PAYMENTS:");
// console.log(
//   JSON.stringify(
//     OrderWithPaymentsPresenter.toResponse(result.order, result.payments),
//     null,
//     2
//   )
// );