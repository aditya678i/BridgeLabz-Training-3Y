"use strict";

// ============================================================
// Q9 – Shopping Cart Total (Classes + RegExp for Coupon)
// Browser: open q9_shoppingCart.html      Node: node q9_shoppingCart.js
// ============================================================

// Coupon format: SAVE or DISC followed by 1-2 digits (SAVE20, DISC10).
// The digits are captured in group 2 and become the discount percentage.
const COUPON_PATTERN = /^(SAVE|DISC)(\d{1,2})$/;

class Cart {
  constructor() {
    this.items = [];
    this.appliedCoupon = null;
    this.discountPercent = 0;
  }

  addItem(name, price, quantity) {
    if (!name || !(price >= 0) || !Number.isInteger(quantity) || quantity < 1) {
      throw new Error("Item needs a name, a non-negative price and a whole quantity of at least 1.");
    }
    this.items.push({ name, price, quantity });
  }

  // Sum of price * quantity for every item (before any coupon).
  getTotal() {
    return this.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }

  // Validates the coupon with RegExp. Returns { valid, message }.
  applyCoupon(code) {
    const match = COUPON_PATTERN.exec(String(code).trim().toUpperCase());
    if (!match) {
      this.appliedCoupon = null;
      this.discountPercent = 0;
      return { valid: false, message: "Invalid coupon. Use a format like SAVE20 or DISC10." };
    }
    const percent = Number(match[2]);
    if (percent < 1) {
      return { valid: false, message: "Coupon discount must be at least 1%." };
    }
    this.appliedCoupon = match[0];
    this.discountPercent = percent;
    return { valid: true, message: `Coupon ${match[0]} applied: ${percent}% off.` };
  }

  getDiscountAmount() {
    return (this.getTotal() * this.discountPercent) / 100;
  }

  getFinalTotal() {
    return this.getTotal() - this.getDiscountAmount();
  }
}

const formatRupees = (amount) => "₹" + amount.toFixed(2);

// ---------------- Node console demo ----------------
if (typeof document === "undefined") {
  console.log("===== Q9: Shopping Cart =====");
  const cart = new Cart();
  cart.addItem("Notebook", 120, 3);
  cart.addItem("Pen Pack", 80, 2);
  cart.addItem("Backpack", 1499, 1);

  console.log("Items:", cart.items);
  console.log("Total (no coupon):", formatRupees(cart.getTotal()));

  for (const code of ["HELLO", "SAVE", "save20", "DISC10", "SAVE200"]) {
    const result = cart.applyCoupon(code);
    console.log(`\nCoupon "${code}" -> ${result.message}`);
    if (result.valid) {
      console.log(`  Discount: ${formatRupees(cart.getDiscountAmount())}, Final total: ${formatRupees(cart.getFinalTotal())}`);
    }
  }
} else {
  // ---------------- Browser UI ----------------
  const cart = new Cart();
  const itemForm = document.getElementById("itemForm");
  const couponForm = document.getElementById("couponForm");
  const itemsBody = document.getElementById("itemsBody");
  const summary = document.getElementById("summary");
  const couponMessage = document.getElementById("couponMessage");
  const itemMessage = document.getElementById("itemMessage");

  function renderCart() {
    itemsBody.innerHTML = "";
    cart.items.forEach((item) => {
      const row = document.createElement("tr");
      [item.name, formatRupees(item.price), item.quantity, formatRupees(item.price * item.quantity)].forEach((value) => {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
      });
      itemsBody.appendChild(row);
    });

    const lines = [`Total: ${formatRupees(cart.getTotal())}`];
    if (cart.appliedCoupon) {
      lines.push(`Coupon ${cart.appliedCoupon} (${cart.discountPercent}%): -${formatRupees(cart.getDiscountAmount())}`);
    }
    lines.push(`Final total: ${formatRupees(cart.getFinalTotal())}`);
    summary.textContent = lines.join("\n");
  }

  itemForm.addEventListener("submit", (event) => {
    event.preventDefault();
    try {
      cart.addItem(
        itemForm.elements.itemName.value.trim(),
        Number(itemForm.elements.price.value),
        Number(itemForm.elements.quantity.value)
      );
      itemMessage.textContent = "";
      itemForm.reset();
      renderCart();
    } catch (error) {
      itemMessage.textContent = error.message;
    }
  });

  couponForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const result = cart.applyCoupon(couponForm.elements.coupon.value);
    couponMessage.className = result.valid ? "message success" : "message error";
    couponMessage.textContent = result.message;
    renderCart();
  });

  renderCart();
}
