/* ===== Profile Popup ===== */
const profileIcon = document.getElementById("profile-icon");
const profilePopup = document.getElementById("profile-popup");
const closePopup = document.getElementById("close-popup");
const userNameDisplay = document.getElementById("userName");
const userEmailDisplay = document.getElementById("userEmail");
const userOrdersList = document.getElementById("userOrders");
const logoutBtn = document.getElementById("logoutBtn");

const users = JSON.parse(localStorage.getItem("users")) || [];
const currentEmail = localStorage.getItem("userEmail");
const currentUser = users.find(u => u.email === currentEmail);

if (currentUser) {
  userNameDisplay.textContent = "Name: " + currentUser.name;
  userEmailDisplay.textContent = "Email: " + currentUser.email;
  const orders = currentUser.orders || [];
  if (orders.length > 0) {
    orders.forEach(item => {
      const li = document.createElement("li");
      li.textContent = item;
      userOrdersList.appendChild(li);
    });
  } else {
    userOrdersList.innerHTML = "<li>No orders yet.</li>";
  }
}

profileIcon.addEventListener("click", () => {
  profilePopup.style.display = "flex";
});

closePopup.addEventListener("click", () => {
  profilePopup.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === profilePopup) profilePopup.style.display = "none";
});

logoutBtn.addEventListener("click", () => {
  localStorage.removeItem("userEmail");
  alert("✅ Logged out successfully!");
  window.location.href = "index.html";
});

/* ===== Search Popup ===== */
const searchIcon = document.getElementById("search-icon");
const searchPopup = document.getElementById("search-popup");
const closeSearch = document.getElementById("close-search");
const searchInput = document.getElementById("searchInput");
const productGrid = document.getElementById("productGrid");

searchIcon.addEventListener("click", () => {
  searchPopup.style.display = "flex";
  searchInput.focus();
});

closeSearch.addEventListener("click", () => {
  searchPopup.style.display = "none";
  searchInput.value = "";
  filterProducts("");
});

window.addEventListener("click", (e) => {
  if (e.target === searchPopup) {
    searchPopup.style.display = "none";
    searchInput.value = "";
    filterProducts("");
  }
});

searchInput.addEventListener("input", (e) => {
  const query = e.target.value.toLowerCase();
  filterProducts(query);
});

function filterProducts(query) {
  const products = productGrid.getElementsByClassName("product-card");
  for (let product of products) {
    const name = product.querySelector("h3").textContent.toLowerCase();
    product.style.display = name.includes(query) ? "block" : "none";
  }
}
