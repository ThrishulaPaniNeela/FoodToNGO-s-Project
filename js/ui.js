// ==========================
// TOAST NOTIFICATION
// ==========================

function showToast(message, type = "success") {

  const toast = document.createElement("div");

  toast.className = "toast show";

  toast.innerText = message;

  if (type === "error") {
    toast.style.background = "#e74c3c";
  }

  document.body.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3000);
}

// ==========================
// HOME PAGE STATS
// ==========================

function renderStats() {

  const totalElement = document.getElementById("totalDonations");

  const deliveredElement = document.getElementById("deliveredCount");

  if (!totalElement || !deliveredElement) return;

  const donations = getDonations();

  totalElement.innerText = donations.length;

  deliveredElement.innerText =
    donations.filter(d => d.status === "Delivered").length;
}

// ==========================
// LISTINGS PAGE
// ==========================

function renderListings() {

  const container = document.getElementById("listingsContainer");

  if (!container) return;

  container.innerHTML = "";

  const donations = getDonations();

  donations.forEach(donation => {

    const card = document.createElement("div");

    card.className = "card";

    card.innerHTML = `
      <h3>${donation.foodType}</h3>

      <p><strong>Quantity:</strong> ${donation.quantity}</p>

      <p><strong>Address:</strong> ${donation.address}</p>

      <p><strong>Pickup:</strong> ${donation.pickupTime}</p>

      <br>

      <span class="badge ${donation.status.toLowerCase()}">
        ${donation.status}
      </span>

      <br><br>

      ${
        donation.status === "Approved"
        ?
        `<button class="btn" onclick="claimDonation(${donation.id})">
          Claim
        </button>`
        :
        ""
      }
    `;

    container.appendChild(card);
  });
}

// Claim donation
function claimDonation(id) {

  updateDonationStatus(id, "Claimed");

  showToast("Donation claimed successfully!");

  renderListings();
}

// ==========================
// DASHBOARD TABLE
// ==========================

function renderDashboard() {

  const tableBody = document.getElementById("dashboardTable");

  if (!tableBody) return;

  tableBody.innerHTML = "";

  const donations = getDonations();

  donations.forEach(donation => {

    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${donation.name}</td>

      <td>${donation.foodType}</td>

      <td>${donation.quantity}</td>

      <td>${donation.address}</td>

      <td>
        <span class="badge ${donation.status.toLowerCase()}">
          ${donation.status}
        </span>
      </td>

      <td>

        <button
          class="btn"
          onclick="approveDonation(${donation.id})">
          Approve
        </button>

        <button
          class="btn secondary"
          onclick="deliverDonation(${donation.id})">
          Delivered
        </button>

        <button
          class="btn"
          style="background:#e74c3c"
          onclick="rejectDonation(${donation.id})">
          Reject
        </button>

      </td>
    `;

    tableBody.appendChild(row);
  });
}

// Approve donation
function approveDonation(id) {

  updateDonationStatus(id, "Approved");

  showToast("Donation approved!");

  renderDashboard();
}

// Delivered donation
function deliverDonation(id) {

  updateDonationStatus(id, "Delivered");

  showToast("Marked as delivered!");

  renderDashboard();
}

// Reject donation
function rejectDonation(id) {

  deleteDonationById(id);

  showToast("Donation rejected!", "error");

  renderDashboard();
}

// ==========================
// INITIAL PAGE LOADS
// ==========================

renderStats();

renderListings();

renderDashboard();