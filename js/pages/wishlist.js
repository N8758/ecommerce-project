document.addEventListener("DOMContentLoaded", () => {
  const wishlist = getItem("wishlist") || [];
  const container = document.getElementById("wishlistItems");

  function renderWishlist() {
    container.innerHTML = "";

    if (wishlist.length === 0) {
      container.innerHTML = "<p>Your wishlist is empty.</p>";
      return;
    }

    wishlist.forEach((item, index) => {
      const div = document.createElement("div");
      div.className = "wishlist-item";

      div.innerHTML = `
        <img src="${item.image}" alt="${item.name}">
        <div class="wishlist-details">
          <h3>${item.name}</h3>
          <p>${formatPrice(item.price)}</p>
          <button class="btn-remove" data-index="${index}">Remove</button>
        </div>
      `;

      container.appendChild(div);
    });

    // Add remove listeners after DOM is rendered
    document.querySelectorAll(".btn-remove").forEach(btn => {
      btn.addEventListener("click", e => {
        const index = e.target.dataset.index;
        wishlist.splice(index, 1);
        setItem("wishlist", wishlist);
        renderWishlist();
      });
    });
  }

  renderWishlist();
});
