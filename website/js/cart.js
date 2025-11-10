// ===== FETCH USER AND CART =====
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let users = JSON.parse(localStorage.getItem("users")) || [];
let userEmail = localStorage.getItem("userEmail");
let user = users.find(u => u.email === userEmail);

const cartList = document.getElementById("cartList");
const cartTotalElem = document.getElementById("cartTotal");
const userNameElem = document.getElementById("userName");
const userEmailElem = document.getElementById("userEmail");
const userOrdersElem = document.getElementById("userOrders");

// ===== DISPLAY CART =====
function displayCart() {
  cartList.innerHTML = "";
  let total = 0;

  if(cart.length === 0){
    cartList.innerHTML = "<p>Your cart is empty.</p>";
    cartTotalElem.innerText = "0.00";
    return;
  }

  cart.forEach((item, index) => {
    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
      <img src="${item.image}" alt="${item.name}" />
      <div class="cart-item-details">
        <p><strong>${item.name}</strong></p>
        <p>Brand: ${item.brand}</p>
        <p>Price: $${item.price}</p>
        <p>Quantity: ${item.quantity}</p>
      </div>
      <button data-index="${index}">Remove</button>
    `;
    cartList.appendChild(div);

    total += item.price * item.quantity;

    div.querySelector("button").addEventListener("click", e => {
      const idx = e.target.getAttribute("data-index");
      cart.splice(idx, 1);
      localStorage.setItem("cart", JSON.stringify(cart));
      displayCart();
      updateProfileOrders();
    });
  });

  cartTotalElem.innerText = total.toFixed(2);
}

// ===== DISPLAY PROFILE & ORDERS =====
function updateProfileOrders() {
  if(!user) return;
  userNameElem.innerText = `Name: ${user.name}`;
  userEmailElem.innerText = `Email: ${user.email}`;

  userOrdersElem.innerHTML = "";
  if(user.orders && user.orders.length > 0){
    user.orders.forEach(item => {
      const li = document.createElement("li");
      li.innerText = `${item.name} - $${item.price}`;
      userOrdersElem.appendChild(li);
    });
  } else {
    userOrdersElem.innerHTML = "<li>No orders yet</li>";
  }
}

// ===== CHECKOUT =====
document.getElementById("checkoutBtn").addEventListener("click", () => {
  if(cart.length === 0){
    alert("Your cart is empty!");
    return;
  }

  // Add cart items to user orders
  if(user){
    if(!user.orders) user.orders = [];
    cart.forEach(item => {
      user.orders.push({ name: item.name, price: item.price });
    });
    const userIndex = users.findIndex(u => u.email === user.email);
    users[userIndex] = user;
    localStorage.setItem("users", JSON.stringify(users));
    updateProfileOrders();
  }

  alert("Checkout successful!");
  cart = [];
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
});

// ===== LOGOUT =====
document.getElementById("logoutBtn").addEventListener("click", () => {
  localStorage.removeItem("userEmail");
  window.location.href = "index.html";
});

// ===== INITIAL DISPLAY =====
displayCart();
updateProfileOrders();
