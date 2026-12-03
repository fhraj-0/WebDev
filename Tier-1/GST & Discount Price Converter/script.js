"use strict";

const itemForm = document.querySelector("#item-form");
const itemNameInput = document.querySelector("#item-name");
const itemPriceInput = document.querySelector("#item-price");
const itemsList = document.querySelector("#items-list");
const modeButtons = document.querySelectorAll(".mode-button");

const items = [];
let selectedMode = "original";
let nextItemId = 1;

const formatPrice = (price) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
  }).format(price);

function getPrice(price) {
  if (selectedMode === "gst") return price * 1.18;
  if (selectedMode === "discount") return price * 0.8;
  return price;
}

function renderItems() {
  itemsList.replaceChildren();

  if (items.length === 0) {
    const emptyState = document.createElement("p");
    emptyState.className = "empty-state";
    emptyState.textContent = "No items yet. Add an item to get started.";
    itemsList.append(emptyState);
    return;
  }

  items.forEach((item) => {
    const itemCard = document.createElement("article");
    itemCard.className = "item-card";

    const details = document.createElement("div");
    details.className = "item-details";

    const name = document.createElement("h3");
    name.textContent = item.name;

    const basePrice = document.createElement("p");
    basePrice.className = "base-price";
    basePrice.textContent = `Base price: ${formatPrice(item.price)}`;

    details.append(name, basePrice);

    const priceDetails = document.createElement("div");
    priceDetails.className = "item-price-details";

    const finalPrice = document.createElement("p");
    finalPrice.className = "final-price";
    finalPrice.textContent = formatPrice(getPrice(item.price));

    const removeButton = document.createElement("button");
    removeButton.className = "remove-button";
    removeButton.type = "button";
    removeButton.textContent = "Remove";
    removeButton.setAttribute("aria-label", `Remove ${item.name}`);
    removeButton.addEventListener("click", () => {
      const itemIndex = items.findIndex((currentItem) => currentItem.id === item.id);
      if (itemIndex !== -1) items.splice(itemIndex, 1);
      renderItems();
    });

    priceDetails.append(finalPrice, removeButton);
    itemCard.append(details, priceDetails);
    itemsList.append(itemCard);
  });
}

itemForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = itemNameInput.value.trim();
  const price = Number(itemPriceInput.value);

  if (!name || itemPriceInput.value === "" || !Number.isFinite(price) || price < 0) {
    return;
  }

  items.push({ id: nextItemId, name, price });
  nextItemId += 1;
  itemForm.reset();
  itemNameInput.focus();
  renderItems();
});

modeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectedMode = button.dataset.mode;

    modeButtons.forEach((modeButton) => {
      const isSelected = modeButton === button;
      modeButton.classList.toggle("active", isSelected);
      modeButton.setAttribute("aria-pressed", String(isSelected));
    });

    renderItems();
  });
});
