const Uuid = require("../utils/uuid");
const Order = require("./Order");

function testTotalPrice(){
    const data = {
        id: Uuid.create(),
          items: [
            { name: "Book", price: 10 },
            { name: "Pen", price: 5 }
          ]
    }

    const order = new Order(data.id, data.items);

    const total = order.getTotal();

    if(total === 15){
        console.log("Test: Success");
    }else{
        console.log("Test: Fail");
    }
}


testTotalPrice()

