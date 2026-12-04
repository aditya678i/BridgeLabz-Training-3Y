// Q8. Dynamic Discount Evaluator

const cart = [
    { item: "Laptop", category: "electronics", price: 45000 },
    { item: "Shoes", category: "fashion", price: 2500 },
    { item: "Book", category: "education", price: 600 }
];

let discountedItemsTotal = 0;

console.log("Item-wise discount report:");

// Apply category-based discounts using a loop and conditionals.
for (const product of cart) {
    let discountRate = 0;

    if (product.category === "electronics") {
        discountRate = 0.10;
    } else if (product.category === "fashion") {
        discountRate = 0.05;
    }

    const discountAmount = product.price * discountRate;
    const finalItemPrice = product.price - discountAmount;
    discountedItemsTotal += finalItemPrice;

    console.log(
        `${product.item}: Original = ₹${product.price}, ` +
        `Discount = ₹${discountAmount.toFixed(2)}, ` +
        `Final = ₹${finalItemPrice.toFixed(2)}`
    );
}

// reduce() calculates the original cart value.
const originalCartTotal = cart.reduce(
    (total, product) => total + product.price,
    0
);

// Apply an additional 5% to the discounted total if original cart value is over ₹50,000.
let extraDiscount = 0;
if (originalCartTotal > 50000) {
    extraDiscount = discountedItemsTotal * 0.05;
}

const finalTotal = discountedItemsTotal - extraDiscount;

console.log("Original cart total: ₹" + originalCartTotal.toFixed(2));
console.log("Total after category discounts: ₹" + discountedItemsTotal.toFixed(2));
console.log("Extra overall discount: ₹" + extraDiscount.toFixed(2));
console.log("Final cart total: ₹" + finalTotal.toFixed(2));
