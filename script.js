const listings = [
  { title: "Green Valley Family House", type: "house", location: "Green Valley", beds: 4, baths: 3, area: 2800, price: 365000, image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=900&q=80" },
  { title: "Downtown Skyline Apartment", type: "apartment", location: "Downtown", beds: 2, baths: 2, area: 1200, price: 245000, image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80" },
  { title: "Old Town Office Space", type: "commercial", location: "Old Town", beds: 0, baths: 2, area: 2400, price: 415000, image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80" },
  { title: "Riverside Luxury Villa", type: "house", location: "Riverside", beds: 5, baths: 4, area: 3600, price: 510000, image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=900&q=80" },
  { title: "City Center Balcony Flat", type: "apartment", location: "City Center", beds: 3, baths: 2, area: 1450, price: 315000, image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=900&q=80" },
  { title: "Business District Retail Unit", type: "commercial", location: "Business District", beds: 0, baths: 1, area: 2200, price: 420000, image: "https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=900&q=80" }
];

let activeType = "all";

function formatPrice(value) {
  return `$${value.toLocaleString("en-US")}`;
}

function titleCase(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function listingCard(item) {
  const meta = item.type === "commercial"
    ? `${item.area} sq ft`
    : `${item.beds} beds • ${item.baths} baths • ${item.area} sq ft`;
  return `
    <div class="col-md-6 col-lg-4 listing-item" data-type="${item.type}" data-location="${item.location.toLowerCase()}" data-price="${item.price}">
      <article class="listing-card">
        <img class="listing-image" src="${item.image}" alt="${item.title}">
        <div class="card-body">
          <span class="badge text-bg-primary mb-2">${titleCase(item.type)}</span>
          <h5 class="mb-2">${item.title}</h5>
          <p class="property-meta mb-2">${item.location}</p>
          <p class="property-meta mb-3">${meta}</p>
          <p class="price-text mb-0">${formatPrice(item.price)}</p>
        </div>
      </article>
    </div>
  `;
}

function renderListings(maxCount = null) {
  const grid = document.getElementById("listingGrid");
  if (!grid) return;
  const source = maxCount ? listings.slice(0, maxCount) : listings;
  grid.innerHTML = source.map((item) => listingCard(item)).join("");
}

function applyFilters() {
  const cards = document.querySelectorAll(".listing-item");
  const noResults = document.getElementById("noResultsMessage");
  const locationValue = (document.getElementById("searchLocation")?.value || "").trim().toLowerCase();
  const budgetValue = document.getElementById("searchBudget")?.value || "all";
  let visibleCount = 0;

  cards.forEach((card) => {
    const typeMatch = activeType === "all" || card.dataset.type === activeType;
    const locationMatch = !locationValue || card.dataset.location.includes(locationValue);
    const budgetMatch = budgetValue === "all" || Number(card.dataset.price) <= Number(budgetValue);
    const show = typeMatch && locationMatch && budgetMatch;
    card.classList.toggle("hide-listing", !show);
    if (show) visibleCount += 1;
  });

  if (noResults) noResults.classList.toggle("d-none", visibleCount !== 0);
}

function setupFilterActions() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const filterTypeSelect = document.getElementById("searchType");
  const form = document.getElementById("propertySearchForm");
  if (!filterButtons.length && !form) return;

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      button.classList.add("active");
      activeType = button.dataset.filter;
      applyFilters();
    });
  });

  if (filterTypeSelect) {
    filterTypeSelect.addEventListener("change", () => {
      activeType = filterTypeSelect.value;
      filterButtons.forEach((b) => b.classList.remove("active"));
      const selected = [...filterButtons].find((b) => b.dataset.filter === activeType);
      if (selected) selected.classList.add("active");
    });
  }

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (filterTypeSelect && filterTypeSelect.value !== "all") activeType = filterTypeSelect.value;
      applyFilters();
    });
  }
}

function setupContactForm() {
  const form = document.getElementById("contactForm");
  const success = document.getElementById("formSuccessMessage");
  if (!form || !success) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      success.classList.add("d-none");
      return;
    }
    form.classList.remove("was-validated");
    form.reset();
    success.classList.remove("d-none");
  });
}

function setupMortgageCalculator() {
  const form = document.getElementById("mortgageForm");
  const result = document.getElementById("mortgageResult");
  if (!form || !result) return;

  const calculate = () => {
    const price = Number(document.getElementById("homePrice").value || 0);
    const downPayment = Number(document.getElementById("downPayment").value || 0);
    const annualRate = Number(document.getElementById("interestRate").value || 0);
    const years = Number(document.getElementById("loanYears").value || 0);

    const principal = Math.max(price - downPayment, 0);
    const monthlyRate = annualRate / 100 / 12;
    const totalMonths = years * 12;
    let monthlyPayment = 0;

    if (principal > 0 && totalMonths > 0) {
      if (monthlyRate === 0) {
        monthlyPayment = principal / totalMonths;
      } else {
        monthlyPayment = principal * (monthlyRate * (1 + monthlyRate) ** totalMonths) / (((1 + monthlyRate) ** totalMonths) - 1);
      }
    }

    result.innerHTML = `Estimated Monthly Payment: <strong>$${monthlyPayment.toFixed(2)}</strong>`;
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    calculate();
  });

  calculate();
}

function setupDarkMode() {
  const button = document.getElementById("modeToggle");
  const key = "ui-project-mode";
  if (localStorage.getItem(key) === "dark") document.body.classList.add("dark-mode");
  if (!button) return;

  const syncText = () => {
    button.textContent = document.body.classList.contains("dark-mode") ? "Light" : "Dark";
  };
  syncText();

  button.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    localStorage.setItem(key, document.body.classList.contains("dark-mode") ? "dark" : "light");
    syncText();
  });
}

function setYear() {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
}

document.addEventListener("DOMContentLoaded", () => {
  const pageType = document.body.dataset.page;
  if (pageType === "home") renderListings(3);
  if (pageType === "listings") renderListings();
  setupFilterActions();
  setupContactForm();
  setupMortgageCalculator();
  setupDarkMode();
  applyFilters();
  setYear();
});
