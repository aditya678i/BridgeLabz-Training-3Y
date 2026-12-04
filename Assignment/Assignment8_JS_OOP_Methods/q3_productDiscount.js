// Q3: Product Discount System (Constructor Function + Prototype)
function Product(name, price) {
  this.name = name;
  this.price = price;
}

// Abstraction: applyDiscount hides the discount math behind a clean method
Product.prototype.applyDiscount = function (percent) {
  const discountAmount = (this.price * percent) / 100;
  return this.price - discountAmount;
};

const laptop = new Product('Laptop', 60000);
const phone = new Product('Smartphone', 25000);
const headphones = new Product('Headphones', 3000);

console.log(`${laptop.name} after 10% discount: ₹${laptop.applyDiscount(10)}`);
console.log(`${phone.name} after 15% discount: ₹${phone.applyDiscount(15)}`);
console.log(`${headphones.name} after 20% discount: ₹${headphones.applyDiscount(20)}`);
