// ==========================
// STORAGE UTILITIES
// ==========================

const STORAGE_KEY = "donations";

// Initialize sample data
function initializeStorage() {

  if (!localStorage.getItem(STORAGE_KEY)) {

    const sampleData = [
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
        notes: "Handle carefully",
        lat: 17.385,
        lng: 78.4867,
        status: "Pending"
      }
    ];

    localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleData));
  }
}

// Get all donations
function getDonations() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

// Save all donations
function saveDonations(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

// Add new donation
function addDonation(donation) {

  const donations = getDonations();

  donations.push(donation);

  saveDonations(donations);
}

// Update donation status
function updateDonationStatus(id, newStatus) {

  let donations = getDonations();

  donations = donations.map(donation => {

    if (donation.id === id) {
      donation.status = newStatus;
    }

    return donation;
  });

  saveDonations(donations);
}

// Delete donation
function deleteDonationById(id) {

  let donations = getDonations();

  donations = donations.filter(donation => donation.id !== id);

  saveDonations(donations);
}

// Initialize immediately
initializeStorage();