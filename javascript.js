// ==========================================
// SEBY UNIVERSE - PRODUITS & PACKS
// ==========================================

const products = [

  // =========================
  // TELEGRAM
  // =========================
  {
    id: "telegram",
    name: "Telegram Stars",
    icon: "⭐",
    image: "assets/telegram.jpg",
    packs: [
      { name: "50 Stars", price: 175 },
      { name: "100 Stars", price: 320 },
      { name: "250 Stars", price: 735 },
      { name: "400 Stars", price: 1510 },
      { name: "1000 Stars", price: 2800 },
      { name: "2500 Stars", price: 6950 },
      { name: "5000 Stars", price: 13500 }
    ]
  },

  // =========================
  // FREE FIRE
  // =========================
  {
    id: "freefire",
    name: "Free Fire Diamonds",
    icon: "💎",
    image: "assets/freefire.jpg",
    packs: [
      { name: "100 + 10 Diamonds", price: 167 },
      { name: "310 + 31 Diamonds", price: 480 },
      { name: "520 + 52 Diamonds", price: 800 },
      { name: "1060 + 106 Diamonds", price: 1650 },
      { name: "2180 + 218 Diamonds", price: 3200 },
      { name: "5600 + 560 Diamonds", price: 8000 }
    ]
  },

  // =========================
  // PUBG
  // =========================
  {
    id: "pubg",
    name: "PUBG Mobile",
    icon: "🎮",
    image: "assets/pubg.jpg",
    packs: []
  },

  // =========================
  // DLS GEMS
  // =========================
  {
    id: "dls-gems",
    name: "DLS Gems",
    icon: "💚",
    image: "assets/dls-gems.jpg",
    packs: [
      { name: "90 Gems", price: 500 },
      { name: "400 Gems", price: 1750 },
      { name: "910 Gems", price: 3500 },
      { name: "2700 Gems", price: 8950 },
      { name: "6000 Gems", price: 21000 }
    ]
  },

  // =========================
  // DLS COINS
  // =========================
  {
    id: "dls-coins",
    name: "DLS Coins",
    icon: "🪙",
    image: "assets/dls-coins.jpg",
    packs: [
      { name: "900 Coins", price: 500 },
      { name: "1950 Coins", price: 1000 },
      { name: "3450 Coins", price: 1600 },
      { name: "6700 Coins", price: 2500 },
      { name: "14500 Coins", price: 4500 },
      { name: "40500 Coins", price: 10000 }
    ]
  },

  // =========================
  // EFOOTBALL
  // =========================
  {
    id: "efootball",
    name: "eFootball Coins",
    icon: "⚽",
    image: "assets/efootball.jpg",
    packs: [
      { name: "130 pièces", price: 250 },
      { name: "300 pièces", price: 600 },
      { name: "550 pièces", price: 950 },
      { name: "1040 pièces", price: 1700 },
      { name: "2130 pièces", price: 3200 },
      { name: "12800 pièces", price: 16480 }
    ]
  },

  // =========================
  // FLEX CITY DIAMONDS
  // =========================
  {
    id: "flex-diamonds",
    name: "Flex City Diamonds",
    icon: "💎",
    image: "assets/flex-diamonds.jpg",
    packs: [
      { name: "360 Diamonds", price: 700 },
      { name: "725 Diamonds", price: 1400 },
      { name: "1980 Diamonds", price: 3400 },
      { name: "8470 Diamonds", price: 6750 },
      { name: "17820 Diamonds", price: 13250 },
      { name: "27500 Diamonds", price: 31900 },
      { name: "49500 Diamonds", price: 47850 },
      { name: "70400 Diamonds", price: 63950 }
    ]
  },

  // =========================
  // FLEX CITY GOLD
  // =========================
  {
    id: "flex-gold",
    name: "Flex City Gold",
    icon: "🪙",
    image: "assets/flex-gold.jpg",
    packs: [
      { name: "2100 Gold", price: 660 },
      { name: "6250 Gold", price: 1900 },
      { name: "17000 Gold", price: 4950 },
      { name: "40000 Gold", price: 10700 },
      { name: "77500 Gold", price: 18900 }
    ]
  }
];


// ==========================================
// VARIABLES
// ==========================================

let selectedProduct = null;
let selectedPack = null;


// ==========================================
// AFFICHER LES PRODUITS
// ==========================================

function showProducts() {

  const container = document.getElementById("productsContainer");

  if (!container) return;

  container.innerHTML = "";

  products.forEach(product => {

    const card = document.createElement("div");

    card.className = "product-card";

    card.innerHTML = `
      <div class="product-icon">
        ${product.icon}
      </div>

      <h3>${product.name}</h3>

      <button onclick="selectProduct('${product.id}')">
        Choisir
      </button>
    `;

    container.appendChild(card);
  });
}


// ==========================================
// CHOISIR UN PRODUIT
// ==========================================

function selectProduct(productId) {

  selectedProduct = products.find(
    product => product.id === productId
  );

  selectedPack = null;

  if (!selectedProduct) return;

  // Afficher le nom du produit sélectionné
  const productName =
    document.getElementById("selectedProduct");

  if (productName) {
    productName.textContent = selectedProduct.name;
  }

  // Reset pack
  const packName =
    document.getElementById("selectedPack");

  if (packName) {
    packName.textContent = "Aucun pack sélectionné";
  }

  const price =
    document.getElementById("selectedPrice");

  if (price) {
    price.textContent = "0 GDES";
  }

  // Faire apparaître les packs
  showPacks();

  // Aller vers la section commande
  const orderSection =
    document.getElementById("packsSection");

  if (orderSection) {
    orderSection.scrollIntoView({
      behavior: "smooth"
    });
  }
}


// ==========================================
// VOIR LES PACKS
// ==========================================

function showPacks() {

  const container =
    document.getElementById("packsContainer");

  if (!container) return;

  container.innerHTML = "";

  if (!selectedProduct) {

    container.innerHTML = `
      <div class="empty-packs">
        <h3>Aucun produit sélectionné</h3>
        <p>Choisissez d'abord un produit.</p>
      </div>
    `;

    return;
  }


  // Si le produit n'a pas encore de prix
  if (selectedProduct.packs.length === 0) {

    container.innerHTML = `
      <div class="empty-packs">
        <h3>${selectedProduct.name}</h3>
        <p>Les packs seront bientôt disponibles.</p>
      </div>
    `;

    return;
  }


  // Titre
  const title = document.createElement("h2");

  title.textContent =
    `Packs ${selectedProduct.name}`;

  container.appendChild(title);


  // Afficher chaque pack
  selectedProduct.packs.forEach((pack, index) => {

    const packCard =
      document.createElement("div");

    packCard.className = "pack-card";

    packCard.innerHTML = `
      <div class="pack-info">
        <strong>${pack.name}</strong>
        <span>${pack.price.toLocaleString()} GDES</span>
      </div>

      <button
        onclick="selectPack(${index})"
        class="pack-button"
      >
        Choisir
      </button>
    `;

    container.appendChild(packCard);
  });
}


// ==========================================
// CHOISIR UN PACK
// ==========================================

function selectPack(index) {

  if (!selectedProduct) return;

  selectedPack =
    selectedProduct.packs[index];

  if (!selectedPack) return;

  const packName =
    document.getElementById("selectedPack");

  if (packName) {
    packName.textContent =
      selectedPack.name;
  }

  const price =
    document.getElementById("selectedPrice");

  if (price) {
    price.textContent =
      `${selectedPack.price.toLocaleString()} GDES`;
  }

  // Aller vers formulaire
  const orderForm =
    document.getElementById("orderForm");

  if (orderForm) {
    orderForm.scrollIntoView({
      behavior: "smooth"
    });
  }
}


// ==========================================
// INITIALISATION
// ==========================================

document.addEventListener(
  "DOMContentLoaded",
  () => {

    showProducts();

    showPacks();

  }
);