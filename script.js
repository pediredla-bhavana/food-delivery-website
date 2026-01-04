let cartCount = 0;

/* =======================
   AUTH CHECK
======================= */
function isUserLoggedIn() {
  return localStorage.getItem("isLoggedIn") === "true";
}

/* =======================
   LOGOUT
======================= */
function logoutUser() {
  localStorage.removeItem("isLoggedIn");
  localStorage.removeItem("user");
  alert("Logged out successfully");
  window.location.href = "login.html";
}


/* =======================
   SCROLL & SEARCH
======================= */
function scrollToCategory(categoryId) {
  document.getElementById(categoryId).scrollIntoView({ behavior: "smooth" });
}

function searchFood() {
  const input = document.getElementById("searchInput").value.toLowerCase();
  const categories = document.querySelectorAll(".category");

  categories.forEach(category => {
    let anyVisible = false;
    const cards = category.querySelectorAll(".food-card");

    cards.forEach(card => {
      const foodName = card.querySelector("h3").innerText.toLowerCase();
      if (foodName.includes(input)) {
        card.style.display = "block";
        anyVisible = true;
      } else {
        card.style.display = "none";
      }
    });

    category.style.display = anyVisible ? "block" : "none";
  });
}

/* =======================
   FOOD DATA
======================= */
const foodData = {
  starters: [
    { name: "Chicken Spring Rolls", price: 120, image: "images/chicken spring rolls.png" },
    { name: "Paneer 65", price: 180, image: "images/paneer.png" },
    { name: "Chicken Lollipop", price: 220, image: "images/chicken lollipop.jpg" },
    { name: "Gobi Manchurian", price: 160, image: "images/gobi manchurian.png" },
    { name: "Crispy Corn", price: 150, image: "images/crispy corn.png" }
  ],
  biriyani: [
    { name: "Chicken Dum Biryani", price: 280, image: "images/chicken dum.png" },
    { name: "Mutton Biryani", price: 350, image: "images/mutton biriyani.png" },
    { name: "Veg Dum Biryani", price: 220, image: "images/Vegetable Dum biriyani.png" },
    { name: "Prawns Dum Biryani", price: 260, image: "images/prawns dum.png" },
    { name: "Egg Dum Biryani", price: 240, image: "images/eg dum.png" }
  ],
  desserts: [
    { name: "Gulab Jamun", price: 90, image: "images/gulab jam.png" },
    { name: "Rasgulla", price: 100, image: "images/rasagulla.png" },
    { name: "Chocolate Brownie", price: 160, image: "images/brownie.jpg" },
    { name: "Ice Cream Sundae", price: 180, image: "images/sundae.jpg" },
    { name: "Fruit Custard", price: 120, image: "images/custard.jpg" }
  ],
  cakes: [
    { name: "Chocolate Cake", price: 450, image: "images/chochlate cake.jpg" },
    { name: "Black Forest Cake", price: 480, image: "images/black forest.jpg" },
    { name: "Red Velvet Cake", price: 520, image: "images/red velvet.jpg" },
    { name: "Butterscotch Cake", price: 460, image: "images/butterscotch.jpg" },
    { name: "Vanilla Cake", price: 400, image: "images/vanilacake.jpg" }
  ],
  icecreams: [
    { name: "Roasted Almond IceCream", price: 120, image: "images/roasted.jpg" },
    { name: "Chocolate IceCream", price: 100, image: "images/choco icecream.jpg" },
    { name: "Pista IceCream", price: 90, image: "images/pista.jpg" },
    { name: "Mango IceCream", price: 95, image: "images/mango.jpg" },
    { name: "Coconut IceCream", price: 110, image: "images/coconut.jpg" }
  ],
  shakes: [
    { name: "Oreo Shake", price: 130, image: "images/oreo.jpg" },
    { name: "Chocolate Shake", price: 140, image: "images/choco shake.jpg" },
    { name: "Strawberry Shake", price: 120, image: "images/strawberry.jpg" },
    { name: "Mango Mastani Shake", price: 110, image: "images/mango mastani.jpg" },
    { name: "Kit-Kat Shake", price: 150, image: "images/kitkat.jpg" }
  ],
  sandwiches: [
    { name: "Veg Sandwich", price: 90, image: "images/veg sandwhich.jpg" },
    { name: "Grilled Cheese Sandwich", price: 120, image: "images/cheese sandwhich.jpg" },
    { name: "Club Sandwich", price: 160, image: "images/club sandwhich.jpg" },
    { name: "Chicken Sandwich", price: 180, image: "images/chicken sandwhich.jpg" },
    { name: "Schezwan Paneer Sandwich", price: 140, image: "images/schezwan paneer sandwhich.jpg" }
  ],
  momos: [
    { name: "Steamed Veg Momos", price: 110, image: "images/Steamed Vg Momos.jpg" },
    { name: "Crispy Fried Paneer Momos", price: 130, image: "images/Crispy Fried Momos.jpg" },
    { name: "Chicken Momos", price: 150, image: "images/chicken momos.jpg" },
    { name: "Fried Momos", price: 160, image: "images/fried momos.jpg" },
    { name: "Tandoori Momos", price: 180, image: "images/tandoori momos.jpg" }
  ],
  chinese: [
    { name: "Veg Fried Rice", price: 180, image: "images/veg fried rice.jpg" },
    { name: "Chicken Fried Rice", price: 220, image: "images/chicken fried rice.jpg" },
    { name: "Veg Noodles", price: 170, image: "images/veg noodles.jpg" },
    { name: "Chicken Noodles", price: 210, image: "images/chicken noodles.jpg" },
    { name: "Manchurian", price: 190, image: "images/manchoorian.jpg" }
  ],
  kfc: [
    { name: "KFC Zinger Burger", price: 199, image: "images/kfc zinger.jpg" },
    { name: "KFC Chicken Bucket", price: 599, image: "images/kfc chicken bucket.jpg" },
    { name: "KFC Hot Wings", price: 249, image: "images/kfc hot wings.jpg" },
    { name: "KFC Popcorn Chicken", price: 179, image: "images/kfc popcorn.jpg" },
    { name: "KFC French Fries", price: 149, image: "images/kfc french fries.jpg" }
  ]
};

/* =======================
   RENDER FOOD
======================= */
const container = document.getElementById("foodContainer");

for (let category in foodData) {
  const categoryDiv = document.createElement("div");
  categoryDiv.className = "category";
  categoryDiv.id = category;

  categoryDiv.innerHTML = `<h2>${category.toUpperCase()}</h2>`;

  const itemsDiv = document.createElement("div");
  itemsDiv.className = "category-items";

  foodData[category].forEach(food => {
    const card = document.createElement("div");
    card.className = "food-card";
    card.innerHTML = `
      <img src="${food.image}">
      <h3>${food.name}</h3>
      <p>₹${food.price}</p>
      <button onclick="addToCart('${food.name}', ${food.price})">Add to Cart</button>
    `;
    itemsDiv.appendChild(card);
  });

  categoryDiv.appendChild(itemsDiv);
  container.appendChild(categoryDiv);
}

/* =======================
   DOM READY
======================= */
document.addEventListener("DOMContentLoaded", () => {

  // Auth buttons
  const loginBtn = document.getElementById("loginBtn");
  const signupBtn = document.getElementById("signupBtn");
  const logoutBtn = document.getElementById("logoutBtn");

  if (isUserLoggedIn()) {
    loginBtn.style.display = "none";
    signupBtn.style.display = "none";
    logoutBtn.style.display = "inline-block";
  } else {
    loginBtn.style.display = "inline-block";
    signupBtn.style.display = "inline-block";
    logoutBtn.style.display = "none";
  }

  logoutBtn.addEventListener("click", logoutUser);

  // Address
  const addressText = document.getElementById("addressText");
  const addAddressBtn = document.getElementById("addAddressBtn");

  const savedAddress = localStorage.getItem("address");
  if (savedAddress) {
    addressText.innerText = "📍 " + savedAddress;
  }

  addAddressBtn.addEventListener("click", () => {
    const address = prompt("Enter your delivery address:");
    if (address && address.trim() !== "") {
      localStorage.setItem("address", address);
      addressText.innerText = "📍 " + address;
    }
  });
});
