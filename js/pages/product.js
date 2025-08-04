// js/pages/product.js

document.addEventListener("DOMContentLoaded", () => {
  const id = getQueryParam("id");
  const product = getProductById(id);

  if (!product) {
    window.location.href = "404.html";
    return;
  }

  // ✅ Updated to match HTML
  document.querySelector("#product-image").src = product.image;
  document.querySelector("#product-name").textContent = product.name;
  document.querySelector("#product-price").textContent = formatPrice(product.price);
  document.querySelector("#product-desc").textContent = product.description;

  document.querySelector("#add-to-cart").addEventListener("click", () => {
    const cart = getItem("cart");
    const exists = cart.find(p => p.id === product.id);

    if (exists) {
      exists.qty += 1;
    } else {
      cart.push({ ...product, qty: 1 });
    }

    setItem("cart", cart);
    alert("Added to cart!");
  });

  document.querySelector("#add-to-wishlist").addEventListener("click", () => {
    const wishlist = getItem("wishlist");
    const already = wishlist.find(p => p.id === product.id);

    if (!already) {
      wishlist.push(product);
      setItem("wishlist", wishlist);
      alert("Added to wishlist!");
    }
  });
});