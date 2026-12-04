// Q6: E-Commerce Dashboard - Product Card Fetcher (Fake Store API)
async function fetchProducts() {
  try {
    const response = await fetch('https://fakestoreapi.com/products');
    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }
    const products = await response.json();

    products.slice(0, 5).forEach((product) => {
      console.log(`Product: ${product.title}`);
      console.log(`Price: $${product.price}`);
      console.log(`Image: ${product.image}\n`);
    });
  } catch (error) {
    console.error('Failed to load products. Please try again.');
  }
}

fetchProducts();
