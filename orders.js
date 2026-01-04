// =========================
// STATUS ICONS
// =========================
const statusIcons = {
  "Order Placed": "🟡",
  "Preparing": "🟠",
  "Out for Delivery": "🔵",
  "Delivered": "🟢"
};

// =========================
// LOGIN CHECK
// =========================
if (localStorage.getItem("isLoggedIn") !== "true") {
  alert("Please login to view your orders");
  window.location.href = "login.html";
}

// =========================
// LOAD ORDERS
// =========================
const orders = JSON.parse(localStorage.getItem("orders")) || [];
const container = document.getElementById("ordersContainer");

if (!container) {
  console.error("ordersContainer not found");
}

if (orders.length === 0) {
  container.innerHTML = "<p>No orders found 😔</p>";
} else {

  // Show latest order first
  orders.slice().reverse().forEach((order, index) => {

    let itemsHTML = "";
    let total = 0;

    order.items.forEach(item => {
      const itemTotal = item.price * item.qty;
      total += itemTotal;

      itemsHTML += `
        <li>
          ${item.itemName} × ${item.qty}
          <span>₹${itemTotal}</span>
        </li>
      `;
    });

    const statusText = order.status || "Order Placed";
    const statusIcon = statusIcons[statusText] || "🟡";

    const div = document.createElement("div");
    div.className = "order-card";

    div.innerHTML = `
      <h3>Order #${index + 1}</h3>

      <p><strong>Date:</strong> ${order.date}</p>
      <p><strong>Address:</strong> ${order.address.address}</p>

      <p class="order-status">
        <strong>Status:</strong>
        ${statusIcon} ${statusText}
      </p>

      <ul class="order-items">
        ${itemsHTML}
      </ul>

      <p class="order-total">
        <strong>Total:</strong> ₹${total}
      </p>
    `;

    container.appendChild(div);
  });
}

// =========================
// BACK BUTTON
// =========================
function goHome() {
  window.location.href = "index.html";
}
