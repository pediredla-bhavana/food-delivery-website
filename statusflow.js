/* =========================
   AUTO ORDER STATUS FLOW
========================= */

const STATUS_FLOW = [
  "Order Placed",
  "Preparing",
  "Out for Delivery",
  "Delivered"
];

function autoUpdateStatus() {
  let orders = JSON.parse(localStorage.getItem("orders")) || [];
  let updated = false;

  orders.forEach(order => {
    let currentIndex = STATUS_FLOW.indexOf(order.status);

    if (currentIndex < STATUS_FLOW.length - 1) {
      order.status = STATUS_FLOW[currentIndex + 1];
      updated = true;
    }
  });

  if (updated) {
    localStorage.setItem("orders", JSON.stringify(orders));
    location.reload(); // 🔥 THIS IS THE KEY
  }
}

// Update status every 10 seconds
setInterval(autoUpdateStatus, 10000);
