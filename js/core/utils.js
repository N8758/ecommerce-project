function formatPrice(price) {
  const validPrice = typeof price === "number" ? price : 0;
  return `₹${validPrice.toFixed(2)}`;
}

function getQueryParam(key) {
  const params = new URLSearchParams(window.location.search);
  return params.get(key);
}

function loadComponent(path, id) {
  fetch(path)
    .then(res => res.text())
    .then(html => {
      document.getElementById(id).innerHTML = html;
    });
}

function createProductCard(product) {
  const card = document.createElement("div");
  card.className = "product-card";
  card.innerHTML = `
    <img src="${product.image}" alt="${product.name}" />
    <h3>${product.name}</h3>
    <p>${formatPrice(product.price)}</p>
    <a href="product.html?id=${product.id}" class="btn">View Product</a>
  `;
  return card;
}
