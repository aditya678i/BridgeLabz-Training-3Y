// Q6: E-Commerce Inventory System (filter, sort, reduce, grouping)
const inventory = [
  { id: 1, name: 'Laptop', category: 'Electronics', price: 55000, stock: 3 },
  { id: 2, name: 'Mouse', category: 'Electronics', price: 800, stock: 25 },
  { id: 3, name: 'Desk Chair', category: 'Furniture', price: 7500, stock: 2 },
  { id: 4, name: 'Coffee Table', category: 'Furniture', price: 4500, stock: 8 },
  { id: 5, name: 'Notebook', category: 'Stationery', price: 120, stock: 4 }
];

// 1. Products with stock < 5
function getLowStockProducts(products) {
  return products.filter((p) => p.stock < 5);
}

// 2. Sort products by price (ascending)
function sortProductsByPrice(products) {
  return [...products].sort((a, b) => a.price - b.price);
}

// 3. Calculate total inventory value
function calculateTotalInventoryValue(products) {
  return products.reduce((total, p) => total + p.price * p.stock, 0);
}

// 4. Group products by category
function groupByCategory(products) {
  return products.reduce((groups, product) => {
    const cat = product.category;
    if (!groups[cat]) groups[cat] = [];
    groups[cat].push(product);
    return groups;
  }, {});
}

console.log('Low Stock Products:', getLowStockProducts(inventory));
console.log('Sorted by Price:', sortProductsByPrice(inventory));
console.log('Total Inventory Value: ₹' + calculateTotalInventoryValue(inventory));
console.log('Grouped by Category:', groupByCategory(inventory));
