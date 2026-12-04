// Q2: Online Food Ordering (map + reduce + Error Handling)
const menu = [
  { item: 'Burger', price: 150 },
  { item: 'Pizza', price: 350 },
  { item: 'Pasta', price: 220 },
  { item: 'Coffee', price: 120 }
];

function calculateBill(orderItems) {
  // Map each ordered item to its price from the menu
  const prices = orderItems.map((orderName) => {
    const found = menu.find((m) => m.item.toLowerCase() === orderName.toLowerCase());
    if (!found) {
      throw new Error(`Invalid menu item ordered: "${orderName}"`);
    }
    return found.price;
  });

  // Calculate total using reduce()
  return prices.reduce((total, price) => total + price, 0);
}

// Valid order
try {
  const bill = calculateBill(['Burger', 'Pizza', 'Coffee']);
  console.log(`Total Bill: ₹${bill}`);
} catch (error) {
  console.error('Order Error:', error.message);
}

// Invalid order
try {
  const bill = calculateBill(['Burger', 'Sushi']);
  console.log(`Total Bill: ₹${bill}`);
} catch (error) {
  console.error('Order Error:', error.message);
}
