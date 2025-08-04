document.addEventListener("DOMContentLoaded", () => {
  const cartItems = getItem("cart") || [];
  const cartContainer = document.getElementById("cartItems");
  const totalBox = document.getElementById("cartTotal");

  function renderCart() {
    cartContainer.innerHTML = "";
    let total = 0;

    if (cartItems.length === 0) {
      cartContainer.innerHTML = "<p>Your cart is empty.</p>";
      totalBox.textContent = "0.00";
      return;
    }

    cartItems.forEach((item, index) => {
      const div = document.createElement("div");
      div.className = "cart-item";
      total += item.price * item.qty;

      div.innerHTML = `
        <img src="${item.image}" alt="${item.name}">
        <div class="cart-item-details">
          <h3>${item.name}</h3>
          <p class="price">${formatPrice(item.price)}</p>
          <input type="number" min="1" value="${item.qty}" data-index="${index}" class="qty-input" />
        </div>
        <button class="btn-remove" data-index="${index}">Remove</button>
      `;

      cartContainer.appendChild(div);
    });

    totalBox.textContent = total.toFixed(2);
  }

  // Handle quantity change
  document.addEventListener("input", (e) => {
    if (e.target.classList.contains("qty-input")) {
      const index = e.target.dataset.index;
      const value = parseInt(e.target.value);
      cartItems[index].qty = value;
      setItem("cart", cartItems);
      renderCart();
    }
  });

  // Handle item removal
  document.addEventListener("click", (e) => {
    if (e.target.classList.contains("btn-remove")) {
      const index = e.target.dataset.index;
      cartItems.splice(index, 1);
      setItem("cart", cartItems);
      renderCart();
    }
  });

  renderCart();
});
