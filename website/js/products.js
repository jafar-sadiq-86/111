// Sample product data
const products = [
  { id: 1, name: "Rolex Submariner", brand: "Rolex", price: 12000, image: "../images/rolex1.jpg" },
  { id: 2, name: "Omega Seamaster", brand: "Omega", price: 9000, image: "../images/omega1.jpg" },
  { id: 3, name: "Casio G-Shock", brand: "Casio", price: 150, image: "../images/casio1.jpg" },
  { id: 4, name: "Tag Heuer Carrera", brand: "Tag Heuer", price: 5000, image: "../images/tag1.jpg" },
  { id: 5, name: "Titan Octane", brand: "Titan", price: 120, image: "../images/titan1.jpg" },
  { id: 6, name: "Rolex Daytona", brand: "Rolex", price: 15000, image: "../images/rolex2.jpg" },
  { id: 7, name: "Omega Speedmaster", brand: "Omega", price: 11000, image: "../images/omega2.jpg" },
  { id: 8, name: "Casio Edifice", brand: "Casio", price: 180, image: "../images/casio2.jpg" },
  { id: 9, name: "Tag Heuer Monaco", brand: "Tag Heuer", price: 5500, image: "../images/tag2.jpg" },
  { id: 10, name: "Titan Edge", brand: "Titan", price: 140, image: "../images/titan2.jpg" },
  { id: 11, name: "Rolex Explorer", brand: "Rolex", price: 13000, image: "../images/rolex3.jpg" },
  { id: 12, name: "Omega Constellation", brand: "Omega", price: 9500, image: "../images/omega3.jpg" },
  { id: 13, name: "Casio Pro Trek", brand: "Casio", price: 160, image: "../images/casio3.jpg" },
  { id: 14, name: "Tag Heuer Formula 1", brand: "Tag Heuer", price: 4800, image: "../images/tag3.jpg" },
  { id: 15, name: "Titan Neo", brand: "Titan", price: 130, image: "../images/titan3.jpg" }
];

const productList = document.getElementById("productList");
const cartList = document.getElementById("cartList");
const cartTotalElem = document.getElementById("cartTotal");
const userOrdersElem = document.getElementById("userOrders");

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let users = JSON.parse(localStorage.getItem("users")) || [];
let userEmail = localStorage.getItem("userEmail");
let user = users.find(u => u.email === userEmail);

// ===== FUNCTIONS =====
function displayProducts(filterBrand = "all") {
  productList.innerHTML = "";
  const searchTerm = localStorage.getItem("searchTerm") || "";

  products
    .filter(p => (filterBrand === "all" ? true : p.brand === filterBrand))
    .filter(p => p.name.toLowerCase().includes(searchTerm))
    .forEach(product => {
      const card = document.createElement("div");
      card.className = "product-card";
      card.innerHTML = `
        <img src="${product.image}" alt="${product.name}" />
        <h3>${product.name}</h3>
        <p>Brand: ${product.brand}</p>
        <p>Price: $${product.price}</p>
        <button data-id="${product.id}">Add to Cart</button>
      `;
      productList.appendChild(card);

      card.querySelector("button").addEventListener("click", () => {
        addToCart(product);
      });
    });

  localStorage.removeItem("searchTerm");
}

function addToCart(product) {
  const existing = cart.find(item => item.id === product.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartDisplay();

  // Add order to user
  if (user) {
    if (!user.orders) user.orders = [];
    user.orders.push({ name: product.name, price: product.price });
    const userIndex = users.findIndex(u => u.email === user.email);
    users[userIndex] = user;
    localStorage.setItem("users", JSON.stringify(users));
    updateProfileOrders();
  }

  alert(`${product.name} added to cart!`);
}

function updateCartDisplay() {
  cartList.innerHTML = "";
  let total = 0;
  cart.forEach((item, index) => {
    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
      <img src="${item.image}" alt="${item.name}" />
      <div class="cart-item-details">
        <p><strong>${item.name}</strong></p>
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
      updateCartDisplay();
    });
  });
  cartTotalElem.innerText = total.toFixed(2);
}

function updateProfileOrders() {
  userOrdersElem.innerHTML = "";
  if (user.orders && user.orders.length > 0) {
    user.orders.forEach(item => {
      const li = document.createElement("li");
      li.innerText = item.name + " - $" + item.price;
      userOrdersElem.appendChild(li);
    });
  } else {
    userOrdersElem.innerHTML = "<li>No orders yet</li>";
  }
}

// ===== BRAND FILTER =====
document.querySelectorAll(".brand-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".brand-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    displayProducts(btn.dataset.brand);
  });
});

// ===== INITIAL DISPLAY =====
displayProducts();
updateCartDisplay();
updateProfileOrders();
