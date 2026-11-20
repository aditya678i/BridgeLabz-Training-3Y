"use strict";

// ============================================================
// Q1 – E-Commerce Product Manager (Classes + Objects)
// Run: node q1_productManager.js
// ============================================================

class Product {
  constructor(id, name, price, category) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.category = category;
  }

  // Reduces the price by the given percentage (e.g. 10 -> 10% off).
  // The price is updated in place; the new price is returned for convenience.
  applyDiscount(percent) {
    if (typeof percent !== "number" || percent < 0 || percent > 100) {
      throw new RangeError(`Discount must be a number between 0 and 100, got: ${percent}`);
    }
    this.price = this.price - (this.price * percent) / 100;
    return this.price;
  }

  // Returns a nicely formatted one-line description of the product.
  getDetails() {
    const formattedPrice = this.price.toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
    return `#${this.id} | ${this.name.padEnd(20)} | ${this.category.padEnd(12)} | ₹${formattedPrice}`;
  }
}

// ---- Create multiple product objects and store them in an array ----
const products = [
  new Product(1, "Wireless Mouse", 799, "Accessories"),
  new Product(2, "Mechanical Keyboard", 3499, "Accessories"),
  new Product(3, "Laptop", 55999, "Computers"),
  new Product(4, "USB Cable", 199, "Accessories"),
  new Product(5, "Smartphone", 18999, "Mobiles"),
  new Product(6, "Phone Case", 499, "Mobiles"),
  new Product(7, "Monitor 24 inch", 9499, "Computers")
];

console.log("===== Q1: E-Commerce Product Manager =====");

console.log("\n--- All products ---");
products.forEach((product) => console.log(product.getDetails()));

// ---- Filter: price > 1000 ----
console.log("\n--- Products with price > 1000 ---");
const expensiveProducts = products.filter((product) => product.price > 1000);
expensiveProducts.forEach((product) => console.log(product.getDetails()));
console.log(`Count: ${expensiveProducts.length}`);

// ---- Apply a 10% discount to one product ----
console.log("\n--- Applying 10% discount to Laptop ---");
const laptop = products.find((product) => product.name === "Laptop");
console.log("Before:", laptop.getDetails());
laptop.applyDiscount(10);
console.log("After :", laptop.getDetails());

// ---- Apply 10% to every product and re-run the filter ----
console.log("\n--- 10% discount on ALL products, then price > 1000 again ---");
products.forEach((product) => product.applyDiscount(10));
products
  .filter((product) => product.price > 1000)
  .forEach((product) => console.log(product.getDetails()));
// Note: Mechanical Keyboard (3499) is still > 1000 after discount (3149.10),
// but cheaper items such as Wireless Mouse stay out of the list.

// ---- Invalid discount is rejected ----
try {
  products[0].applyDiscount(150);
} catch (error) {
  console.log(`\nInvalid discount rejected -> ${error.name}: ${error.message}`);
}
