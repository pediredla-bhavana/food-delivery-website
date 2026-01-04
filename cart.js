// =========================
// GET CART FROM STORAGE
// =========================
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// =========================
// UPDATE CART COUNT (HEADER)
// =========================
function updateCartCount() {
  const cartCountEl = document.getElementById("cartCount");
  if (cartCountEl) {
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    cartCountEl.innerText = count;
  }
}

// =========================
// ADD TO CART
// =========================
function addToCart(itemName, price) {

  // Login check
  if (localStorage.getItem("isLoggedIn") !== "true") {
    alert("Please login to add items to cart");
    window.location.href = "login.html";
    return;
  }

  const existingItem = cart.find(item => item.itemName === itemName);

  if (existingItem) {
    existingItem.qty += 1;
  } else {
    cart.push({
      itemName,
      price,
      qty: 1
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();

  alert(itemName + " added to cart 🛒");
}

// =========================
// RENDER CART
// =========================
function renderCart() {
  const cartItemsDiv = document.getElementById("cartItems");
  const totalEl = document.getElementById("totalAmount");

  if (!cartItemsDiv || !totalEl) return;

  cartItemsDiv.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    cartItemsDiv.innerHTML = "<p>Your cart is empty 😔</p>";
    totalEl.innerText = "0";
    return;
  }

  cart.forEach((item, index) => {
    const itemTotal = item.price * item.qty;
    total += itemTotal;

    const div = document.createElement("div");
    div.className = "cart-item";

    div.innerHTML = `
      <span>${item.itemName}</span>
      <span>₹${item.price}</span>

      <div class="qty-box">
        <button onclick="decreaseQty(${index})">−</button>
        <span>${item.qty}</span>
        <button onclick="increaseQty(${index})">+</button>
      </div>

      <span>₹${itemTotal}</span>
      <button class="remove-btn" onclick="removeItem(${index})">❌</button>
    `;

    cartItemsDiv.appendChild(div);
  });

  totalEl.innerText = total;
}

// =========================
// QTY CONTROLS
// =========================
function increaseQty(index) {
  cart[index].qty += 1;
  saveAndRender();
}

function decreaseQty(index) {
  if (cart[index].qty > 1) {
    cart[index].qty -= 1;
  } else {
    cart.splice(index, 1);
  }
  saveAndRender();
}

// =========================
// REMOVE ITEM
// =========================
function removeItem(index) {
  cart.splice(index, 1);
  saveAndRender();
}

// =========================
// SAVE + REFRESH
// =========================
function saveAndRender() {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  renderCart();
}

// =========================
// PLACE ORDER → PAYMENT PAGE
// =========================
function placeOrder() {
  if (cart.length === 0) {
    alert("Cart is empty");
    return;
  }

  // Redirect to payment page
  window.location.href = "payment.html";
}

// =========================
// ON PAGE LOAD
// =========================
updateCartCount();
renderCart();
