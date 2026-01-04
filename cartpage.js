const cartItemsDiv = document.getElementById("cartItems");
const totalPriceText = document.getElementById("totalPrice");

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let total = 0;

if (cart.length === 0) {
  cartItemsDiv.innerHTML = "<p>Your cart is empty 😢</p>";
} else {
  cart.forEach(item => {
    const div = document.createElement("div");
    div.innerHTML = `<p>${item.itemName} - ₹${item.price}</p>`;
    cartItemsDiv.appendChild(div);
    total += item.price;
  });
}

totalPriceText.innerText = "Total: ₹" + total;
