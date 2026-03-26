// PRODUKTER (ARRAY)
const products = [
  {
    name: "Sur Mix",
    price: 25,
    category: "Slik",
    inStock: true,
    image: "sweet-shop-picknmix.svg",
  },
  {
    name: "Cookie",
    price: 30,
    category: "Snack",
    inStock: true,
    image: "sweet-shop-cookie.svg",
  },
  {
    name: "Lakrids",
    price: 18,
    category: "Slik",
    inStock: false,
    image: "sweet-shop-lakrids.svg",
  },
];

// KURV
let cart = [];

// HTML ELEMENTER
const productContainer = document.getElementById("productContainer");
const cartContainer = document.getElementById("cartContainer");
const cartTotal = document.getElementById("cartTotal");

const showAllBtn = document.getElementById("showAllBtn");
const cheapBtn = document.getElementById("cheapBtn");
const inStockBtn = document.getElementById("inStockBtn");
const clearCartBtn = document.getElementById("clearCartBtn");

const statusText = document.getElementById("statusText");
const timeText = document.getElementById("timeText");

// VIS PRODUKTER
function displayProducts(list) {
  productContainer.innerHTML = "";

  list.forEach((product, index) => {
    let stockText;
    if (product.inStock) {
      stockText = "På lager";
    } else {
      stockText = "Ikke på lager";
    }

    let priceType;
    if (product.price <= 25) {
      priceType = "Billig";
    } else {
      priceType = "Dyr";
    }

    productContainer.innerHTML += `
      <div class="product-card">
        <img src="${product.image}">
        <h3>${product.name}</h3>
        <p>Pris: ${product.price}</p>
        <p>${stockText}</p>
        <p>${priceType}</p>
        <button onclick="addToCart(${index})">Læg i kurv</button>
      </div>
    `;
  });
}

// LÆG I KURV
function addToCart(index) {
  if (products[index].inStock) {
    cart.push(products[index]);
    displayCart();
  } else {
    alert("Ikke på lager!");
  }
}

// VIS KURV
function displayCart() {
  cartContainer.innerHTML = "";

  let total = 0;

  if (cart.length === 0) {
    cartContainer.innerHTML = "Kurven er tom";
  }

  cart.forEach((item) => {
    cartContainer.innerHTML += `
      <div class="cart-item">
        ${item.name} - ${item.price} kr.
      </div>
    `;

    total += item.price;
  });

  cartTotal.innerText = "Total: " + total + " kr.";
}

// TØM KURV
clearCartBtn.addEventListener("click", function () {
  cart = [];
  displayCart();
});

// ÅBNINGSTIDER
function checkOpeningHours() {
  let hour = new Date().getHours();

  if (hour >= 12 && hour < 22) {
    document.body.classList.add("open");
    statusText.innerText = "Åben";
  } else {
    document.body.classList.add("closed");
    statusText.innerText = "Lukket";
  }

  timeText.innerText = "Klokken er: " + hour;
}

// FILTER KNAPPER - billige, på lager, alle
showAllBtn.addEventListener("click", function () {
  displayProducts(products);
});

cheapBtn.addEventListener("click", function () {
  let cheap = products.filter((p) => p.price <= 25);
  displayProducts(cheap);
});

inStockBtn.addEventListener("click", function () {
  let stock = products.filter((p) => p.inStock);
  displayProducts(stock);
});

// START
displayProducts(products);
displayCart();
checkOpeningHours();
