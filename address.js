function saveAddress() {
  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const address = document.getElementById("address").value;

  if (!name || !phone || !address) {
    alert("Please fill all fields");
    return;
  }

  const userAddress = { name, phone, address };
  localStorage.setItem("userAddress", JSON.stringify(userAddress));

  alert("Address saved successfully ✅");
  window.location.href = "cart.html";
}
