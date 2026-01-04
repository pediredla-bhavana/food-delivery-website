function signup() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (!name || !email || !password) {
    alert("Please fill all fields");
    return;
  }

  const user = { name, email, password };
  localStorage.setItem("user", JSON.stringify(user));
  alert("Signup successful");
  window.location.href = "login.html";
}

function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const storedUser = JSON.parse(localStorage.getItem("user"));

  if (!storedUser) {
    alert("No account found");
    return;
  }

  if (email === storedUser.email && password === storedUser.password) {
    localStorage.setItem("isLoggedIn", "true");
    alert("Login successful");
    window.location.href = "index.html";
  } else {
    alert("Wrong email or password");
  }
}
function loginUser() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (email && password) {
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("userEmail", email);
    window.location.href = "index.html";
  } else {
    alert("Please enter email and password");
  }
}
function logoutUser() {
  localStorage.removeItem("isLoggedIn");
  localStorage.removeItem("user");

  alert("Logged out successfully");
  window.location.href = "index.html";
}

const isLoggedIn = localStorage.getItem("isLoggedIn");

if (isLoggedIn) {
  document.getElementById("loginBtn").style.display = "none";
  document.getElementById("signupBtn").style.display = "none";
} else {
  document.getElementById("logoutBtn").style.display = "none";
}
