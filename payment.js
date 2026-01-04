function processPayment() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const address = JSON.parse(localStorage.getItem("userAddress"));

  if (cart.length === 0) {
    alert("Cart is empty");
    return;
  }

  const method = document.querySelector('input[name="payment"]:checked').value;

  let orders = JSON.parse(localStorage.getItem("orders")) || [];

  orders.push({
    items: cart,
    address,
    date: new Date().toLocaleString(),
    status: "Order Placed",
    paymentMethod: method,
    orderTime: Date.now()   // 🔥 needed for auto status flow
  });

  localStorage.setItem("orders", JSON.stringify(orders));
  localStorage.removeItem("cart");

  window.location.href = "payment-success.html";
}
