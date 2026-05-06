// ==========================
// STORAGE SETUP
// ==========================
function initData() {
  if (!localStorage.getItem("donations")) {
    const sample = [
      {
        id: Date.now(),
        name: "Demo Donor",
        phone: "9999999999",
        foodType: "Rice & Curry",
        quantity: 10,
        condition: "Fresh",
        preparedTime: "10:00",
        pickupTime: "13:00",
        address: "Hyderabad",
        notes: "",
        lat: 17.385,
        lng: 78.4867,
        status: "Pending"
      }
    ];
    localStorage.setItem("donations", JSON.stringify(sample));
  }
}
initData();

// ==========================
// TOAST
// ==========================
function showToast(message, type="success") {
  let toast = document.createElement("div");
  toast.className = "toast show";
  toast.innerText = message;

  if(type === "error") toast.style.background = "#e74c3c";

  document.body.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3000);
}

// ==========================
// NAVBAR TOGGLE (OPTIONAL)
// ==========================
const navLinks = document.querySelector(".nav-links");
if(navLinks){
  document.addEventListener("click", (e)=>{
    if(e.target.classList.contains("menu-toggle")){
      navLinks.classList.toggle("show");
    }
  });
}

// ==========================
// DONATE FORM
// ==========================
const donationForm = document.getElementById("donationForm");

if (donationForm) {
  donationForm.addEventListener("submit", function (e) {
    e.preventDefault();

    if (typeof lat === "undefined" || typeof lng === "undefined") {
      showToast("Please select location on map", "error");
      return;
    }

    let donations = JSON.parse(localStorage.getItem("donations")) || [];

    const newDonation = {
      id: Date.now(),
      name: document.getElementById("name").value,
      phone: document.getElementById("phone").value,
      foodType: document.getElementById("foodType").value,
      quantity: document.getElementById("quantity").value,
      condition: document.getElementById("condition").value,
      preparedTime: document.getElementById("preparedTime").value,
      pickupTime: document.getElementById("pickupTime").value,
      address: document.getElementById("address").value,
      notes: document.getElementById("notes").value,
      lat,
      lng,
      status: "Pending"
    };

    donations.push(newDonation);
    localStorage.setItem("donations", JSON.stringify(donations));

    showToast("Donation submitted successfully!");
    donationForm.reset();
  });
}

// ==========================
// LISTINGS PAGE
// ==========================
function loadListings() {
  const container = document.getElementById("listingsContainer");
  if (!container) return;

  container.innerHTML = "";
  let donations = JSON.parse(localStorage.getItem("donations")) || [];

  donations.forEach(d => {
    let card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <h3>${d.foodType}</h3>
      <p>Qty: ${d.quantity}</p>
      <p>${d.address}</p>
      <p>Pickup: ${d.pickupTime}</p>
      <span class="badge ${d.status.toLowerCase()}">${d.status}</span>
      <br><br>
      ${d.status !== "Delivered" ? `<button onclick="claimDonation(${d.id})" class="btn">Claim</button>` : ""}
    `;

    container.appendChild(card);
  });
}
loadListings();

function claimDonation(id) {
  let donations = JSON.parse(localStorage.getItem("donations")) || [];

  donations = donations.map(d => {
    if (d.id === id && d.status === "Approved") {
      d.status = "Claimed";
    }
    return d;
  });

  localStorage.setItem("donations", JSON.stringify(donations));
  showToast("Donation claimed!");
  loadListings();
}

// ==========================
// ADMIN LOGIN
// ==========================
const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const user = document.getElementById("userId").value;
    const pass = document.getElementById("password").value;

    if (user === "ngoadmin" && pass === "food123") {
      showToast("Login successful!");
      setTimeout(() => {
        window.location.href = "dashboard.html";
      }, 1000);
    } else {
      showToast("Invalid credentials", "error");
    }
  });
}

// ==========================
// DASHBOARD
// ==========================
function loadDashboard() {
  const table = document.getElementById("dashboardTable");
  if (!table) return;

  table.innerHTML = "";
  let donations = JSON.parse(localStorage.getItem("donations")) || [];

  donations.forEach(d => {
    let row = document.createElement("tr");

    row.innerHTML = `
      <td>${d.name}</td>
      <td>${d.foodType}</td>
      <td>${d.quantity}</td>
      <td>${d.address}</td>
      <td><span class="badge ${d.status.toLowerCase()}">${d.status}</span></td>
      <td>
        <button onclick="approveDonation(${d.id})" class="btn">Approve</button>
        <button onclick="deliverDonation(${d.id})" class="btn secondary">Delivered</button>
        <button onclick="deleteDonation(${d.id})" class="btn" style="background:#e74c3c">Reject</button>
      </td>
    `;

    table.appendChild(row);
  });
}
loadDashboard();

function approveDonation(id) {
  let donations = JSON.parse(localStorage.getItem("donations")) || [];

  donations.forEach(d => {
    if (d.id === id) d.status = "Approved";
  });

  localStorage.setItem("donations", JSON.stringify(donations));
  showToast("Approved!");
  loadDashboard();
}

function deliverDonation(id) {
  let donations = JSON.parse(localStorage.getItem("donations")) || [];

  donations.forEach(d => {
    if (d.id === id) d.status = "Delivered";
  });

  localStorage.setItem("donations", JSON.stringify(donations));
  showToast("Marked as Delivered!");
  loadDashboard();
}

function deleteDonation(id) {
  let donations = JSON.parse(localStorage.getItem("donations")) || [];

  donations = donations.filter(d => d.id !== id);

  localStorage.setItem("donations", JSON.stringify(donations));
  showToast("Deleted!");
  loadDashboard();
}

// ==========================
// HOME STATS
// ==========================
function loadStats() {
  const total = document.getElementById("totalDonations");
  const delivered = document.getElementById("deliveredCount");

  if (!total || !delivered) return;

  let donations = JSON.parse(localStorage.getItem("donations")) || [];

  total.innerText = donations.length;
  delivered.innerText = donations.filter(d => d.status === "Delivered").length;
}
loadStats();

// ==========================
// REQUEST FORM
// ==========================
const requestForm = document.getElementById("requestForm");

if(requestForm){
  requestForm.addEventListener("submit", (e)=>{
    e.preventDefault();
    showToast("Request submitted successfully!");
    requestForm.reset();
  });
}