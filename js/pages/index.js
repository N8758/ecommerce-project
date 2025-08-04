document.addEventListener("DOMContentLoaded", () => {
  const productGrid = document.getElementById("product-grid");
  const products = getAllProducts();

  if (!productGrid) return;

  products.forEach(product => {
    const card = createProductCard(product);
    productGrid.appendChild(card);
  });
});
