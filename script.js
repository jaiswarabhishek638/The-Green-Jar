// Theme toggle
function toggleTheme() {
  const d = document.documentElement;
  d.setAttribute(
    "data-theme",
    d.getAttribute("data-theme") === "dark" ? "" : "dark",
  );
  localStorage.setItem("theme", d.getAttribute("data-theme"));
}
(function () {
  const t = localStorage.getItem("theme");
  if (t) document.documentElement.setAttribute("data-theme", t);
})();

// Modal
function openModal(tab) {
  document.getElementById("auth-modal").classList.add("active");
  switchTab(tab || "login");
}
function closeModal() {
  document.getElementById("auth-modal").classList.remove("active");
}
function closeModalOutside(e) {
  if (e.target === document.getElementById("auth-modal")) closeModal();
}
function switchTab(tab) {
  const loginF = document.getElementById("login-form");
  const signupF = document.getElementById("signup-form");
  const tabs = document.querySelectorAll(".modal-tab");
  const title = document.getElementById("modal-title");
  const sub = document.getElementById("modal-subtitle");
  document.getElementById("auth-success").classList.remove("show");
  if (tab === "login") {
    loginF.style.display = "block";
    signupF.style.display = "none";
    tabs[0].classList.add("active");
    tabs[1].classList.remove("active");
    title.textContent = "Welcome back";
    sub.textContent = "Sign in to track your orders and manage subscriptions.";
  } else {
    loginF.style.display = "none";
    signupF.style.display = "block";
    tabs[1].classList.add("active");
    tabs[0].classList.remove("active");
    title.textContent = "Create account";
    sub.textContent =
      "Join The Green Jar community and unlock exclusive member benefits.";
  }
}
function handleLogin() {
  const e = document.getElementById("l-email").value;
  const p = document.getElementById("l-pass").value;
  if (!e || !p) {
    alert("Please fill in all fields.");
    return;
  }
  const s = document.getElementById("auth-success");
  s.textContent = "✅ Logged in successfully! Welcome back to The Green Jar.";
  s.classList.add("show");
  setTimeout(closeModal, 2000);
}
function handleSignup() {
  const n = document.getElementById("s-name").value;
  const e = document.getElementById("s-email").value;
  const p = document.getElementById("s-pass").value;
  if (!n || !e || !p) {
    alert("Please fill in all fields.");
    return;
  }
  if (p.length < 8) {
    alert("Password must be at least 8 characters.");
    return;
  }
  const s = document.getElementById("auth-success");
  s.textContent = "✅ Account created! A welcome email has been sent to " + e;
  s.classList.add("show");
  setTimeout(closeModal, 2500);
}

// Card format
function formatCard(i) {
  let v = i.value.replace(/\D/g, "").substring(0, 16);
  i.value = v.match(/.{1,4}/g)?.join("  ") || v;
}

// Cart
let cartItems = [{ name: "Moringa Classic Powder", price: 799, qty: 1 }];
function addToCart(name, priceStr) {
  const price = parseInt(priceStr.replace(/[^0-9]/g, ""));
  cartItems.push({ name, price, qty: 1 });
  renderCart();
  document.getElementById("checkout").scrollIntoView({ behavior: "smooth" });
}
function renderCart() {
  const container = document.getElementById("cart-items");
  let total = 0;
  const icons = { gold: "🏆", classic: "🫙" };
  container.innerHTML = cartItems
    .map((item) => {
      total += item.price * item.qty;
      const icon = item.name.toLowerCase().includes("gold") ? "🏆" : "🫙";
      return `<div class="order-item"><div class="order-img">${icon}</div><div><div class="order-name">${item.name}</div><div class="order-qty">× ${item.qty}</div></div><div class="order-price">₹${(item.price * item.qty).toLocaleString()}</div></div>`;
    })
    .join("");
  document.getElementById("cart-total").textContent =
    "₹" + total.toLocaleString();
}

// Payment
function processPayment() {
  const name = document.getElementById("pay-name").value;
  const email = document.getElementById("pay-email").value;
  if (!name || !email) {
    alert("Please fill in your name and email.");
    return;
  }
  const btn = document.querySelector(".pay-btn");
  btn.textContent = "Processing…";
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = "🔒 Pay Securely Now";
    btn.disabled = false;
    const s = document.getElementById("pay-success");
    s.textContent =
      "✅ Payment successful! Confirmation sent to " +
      email +
      ". Thank you, " +
      name +
      "!";
    s.classList.add("show");
  }, 2200);
}

// Scroll animations
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.1 },
);
document.querySelectorAll(".fade-in").forEach((el) => observer.observe(el));

// Card icon toggle
document.querySelectorAll(".card-icon").forEach((icon) => {
  icon.addEventListener("click", function () {
    document
      .querySelectorAll(".card-icon")
      .forEach((i) => i.classList.remove("active"));
    this.classList.add("active");
  });
});
