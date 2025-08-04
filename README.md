# Ecommerce Website Project

## Overview

This is a simple yet fully functional **Ecommerce Website** built with HTML, CSS, and JavaScript. It showcases multiple product categories, allows users to browse products, add items to a shopping cart or wishlist, and complete checkout with a user-friendly form.

The project focuses on frontend functionality using **localStorage** to persist cart and wishlist data without backend or database.

---

## Folder Structure

```plaintext
ecommerce-project/
│
├── index.html                   ← Homepage: shows all products from all categories
├── product.html                 ← Product Detail Page: dynamically loads product info by ID
├── cart.html                    ← Shopping Cart Page: displays items with quantity control & total
├── checkout.html                ← Checkout Page: user fills in name, address, email for order
├── wishlist.html                ← Wishlist Page: user can view and manage saved items
├── 404.html                     ← Page Not Found (optional but professional)

├── css/
│   ├── base/
│   │   ├── reset.css            ← CSS reset for cross-browser consistency
│   │   └── variables.css        ← CSS variables for colors, fonts, spacing
│   ├── pages/
│   │   ├── index.css            ← Styles specific to homepage
│   │   ├── product.css          ← Styles for product detail page
│   │   ├── cart.css             ← Styles for cart page
│   │   ├── checkout.css         ← Styles for checkout page
│   │   └── wishlist.css         ← Styles for wishlist page
│   └── components.css           ← Reusable styles: navbar, buttons, cards, footer, modals

├── js/
│   ├── pages/
│   │   ├── index.js             ← Loads products, handles category filtering on homepage
│   │   ├── product.js           ← Displays product details, add to cart/wishlist functions
│   │   ├── cart.js              ← Manages cart items: add/remove/update, calculate total
│   │   ├── checkout.js          ← Checkout form validation and order confirmation
│   │   └── wishlist.js          ← Manage wishlist items: add/remove/view

│   ├── core/
│   │   ├── storage.js           ← Helper functions to interact with `localStorage`
│   │   ├── products.js          ← Product data array (ID, name, price, image, category)
│   │   └── utils.js             ← Utility functions like price formatting, URL param parsing

├── images/
│   ├── shoes/                   ← Product images by category
│   ├── electronics/
│   ├── tshirts/
│   └── watches/

├── components/
│   ├── header.html              ← Reusable navigation bar
│   ├── footer.html              ← Reusable footer
│   └── product-card.html        ← HTML template for product cards, injected via JS

├── README.md                    ← This file: Project overview, setup, features
├── .gitignore                   ← Files and folders to ignore in git
└── LICENSE                     ← Optional open source license (MIT recommended)
````

---

## Features

* **Homepage (`index.html`):**
  Displays all products from multiple categories (shoes, electronics, tshirts, watches). Users can filter products by category.

* **Product Detail (`product.html`):**
  Shows detailed information for each product dynamically based on product ID passed in URL.

* **Shopping Cart (`cart.html`):**
  Users can add/remove products, update quantity, and see total price in real-time. Cart data is saved in `localStorage`.

* **Wishlist (`wishlist.html`):**
  Users can save favorite products for later. Wishlist is persistent using `localStorage`.

* **Checkout (`checkout.html`):**
  User fills out a form with their name, address, and email. The form validates input before submission (currently simulated with a confirmation message).

* **Reusable Components:**
  Header, footer, and product cards are modular HTML snippets reused across pages.

* **Responsive Design:**
  The site uses CSS variables and modular styles for easy maintenance and responsiveness.

* **No Backend Required:**
  All data persistence is handled in browser storage (`localStorage`), suitable for demo and learning purposes.

---

## Setup Instructions

1. **Clone the repository:**

   ```bash
   git clone https://github.com/yourusername/ecommerce-project.git
   cd ecommerce-project
   ```

2. **Open the project:**

   Open the `index.html` file in your favorite browser. You can do this by:

   * Double-clicking the file, OR
   * Right-click → Open with → Your browser

3. **Explore the project:**

   * Browse products on the homepage
   * Click on any product to see details
   * Add items to cart or wishlist
   * Manage cart and wishlist
   * Proceed to checkout and fill the form

---

## Technologies Used

* **HTML5** – Markup for pages and reusable components
* **CSS3** – Styling including resets, variables, and modular page/component styles
* **JavaScript (ES6+)** – DOM manipulation, event handling, data management
* **Browser localStorage** – Persist cart and wishlist data

---

## How to Extend

* Add backend integration with APIs for real product data and order processing
* Implement user authentication (login/signup)
* Add payment gateway integration in checkout
* Make the UI fully responsive for all device sizes
* Add search functionality and sorting on product lists

---

**Happy Coding!** 🚀
