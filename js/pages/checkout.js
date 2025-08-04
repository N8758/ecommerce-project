document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("checkoutBtn").addEventListener("click", () => {
    const name = document.getElementById("name")?.value;
    const email = document.getElementById("email")?.value;
    const address = document.getElementById("address")?.value;

    if (!name || !email || !address) {
      alert("Please fill all fields.");
      return;
    }

    // clear cart after order
    setItem("cart", []);
    alert("✅ Order placed successfully!");
    window.location.href = "index.html";
  });
});
