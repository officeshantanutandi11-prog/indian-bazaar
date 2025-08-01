document.addEventListener("DOMContentLoaded", () => {
  const sources = [
    { file: "data/flipkart-products.json", brand: "Flipkart" },
    { file: "data/amazon-products.json", brand: "Amazon" },
    { file: "data/meesho-products.json", brand: "Meesho" },
    { file: "data/myntra-products.json", brand: "Myntra" }
  ];

  sources.forEach(source => {
    fetch(source.file)
      .then(res => res.json())
      .then(data => displayProducts(data, source.brand))
      .catch(err => console.error(`Error loading ${source.brand} products`, err));
  });
});

function displayProducts(products, brand) {
  const container = document.getElementById("products");

  products.forEach(product => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${product.image}" alt="${product.title}">
      <h3>${product.title}</h3>
      <p><strong>₹${product.price}</strong></p>
      <p>🛍️ <strong>${brand}</strong></p>
      <a href="${product.url}" target="_blank">
        <button>Buy on ${brand}</button>
      </a>
    `;

    container.appendChild(card);
  });
}

// 🔄 Load Products
fetch('products.json')
  .then(res => res.json())
  .then(data => {
    const container = document.getElementById('product-list');
    data.forEach(product => {
      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `
        <img src="${product.image}" />
        <h3>${product.name}</h3>
        <p>${product.price}</p>
        <a href="${product.link}" target="_blank">Buy Now</a>
      `;
      container.appendChild(card);
    });
  });
  //Local Seller Section
  const sellers = [
  {
    name: "Ravi Kirana Store",
    location: "Jaipur, Rajasthan",
    product: "Desi Ghee (1L)",
    image: "https://via.placeholder.com/200x150",
    contact: "https://wa.me/91XXXXXXXXXX"
  },
  {
    name: "Neha Boutique",
    location: "Bhopal, MP",
    product: "Cotton Kurtis",
    image: "https://via.placeholder.com/200x150",
    contact: "https://wa.me/91XXXXXXXXXX"
  },
];

const sellerContainer = document.getElementById("seller-list");

sellers.forEach(seller => {
  const card = document.createElement("div");
  card.className = "product-card";
  card.innerHTML = `
    <img src="${seller.image}" alt="${seller.product}">
    <h3>${seller.name}</h3>
    <p>${seller.product} <br>📍 ${seller.location}</p>
    <a href="${seller.contact}" target="_blank">Contact Seller</a>
  `;
  sellerContainer.appendChild(card);
});


// 🔄 Load Sellers
fetch('sellers.json')
  .then(res => res.json())
  .then(data => {
    const container = document.getElementById('seller-list');
    data.forEach(seller => {
      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `
        <h3>${seller.name}</h3>
        <p><strong>${seller.product}</strong></p>
        <p>${seller.city}</p>
        <p>${seller.price}</p>
        <p>📞 ${seller.contact}</p>
      `;
      container.appendChild(card);
    });
  });


