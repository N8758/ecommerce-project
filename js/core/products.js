// js/core/products.js

const PRODUCTS = [
  // Shoes (5)
  { id: 1, name: "Nike Air Flex", category: "shoes", price: 3999, image: "images/shoes/shoes1.jpg", description: "Lightweight running shoes." },
  { id: 2, name: "Adidas Sprint Star", category: "shoes", price: 4599, image: "images/shoes/shoes2.jpg", description: "Breathable upper mesh." },
  { id: 9, name: "Puma Active", category: "shoes", price: 3499, image: "images/shoes/shoes3.jpg", description: "Stylish sportswear shoe." },
  { id: 10, name: "Reebok Floatride", category: "shoes", price: 4999, image: "images/shoes/shoes4.jpg", description: "Responsive cushioning." },
  { id: 11, name: "Campus Runner", category: "shoes", price: 2999, image: "images/shoes/shoes5.jpg", description: "Affordable daily wear." },

  // Electronics (5)
  { id: 3, name: "Boat Rockerz 550", category: "electronics", price: 1999, image: "images/electronics/electronics1.jpg", description: "Wireless headphones." },
  { id: 4, name: "Noise ColorFit Pulse", category: "electronics", price: 2799, image: "images/electronics/electronics2.jpg", description: "Smartwatch with HR monitor." },
  { id: 12, name: "Mi Smart Band 6", category: "electronics", price: 2299, image: "images/electronics/electronics3.jpg", description: "Fitness tracker." },
  { id: 13, name: "Realme Earbuds", category: "electronics", price: 1599, image: "images/electronics/electronics4.jpg", description: "TWS earbuds with ENC." },
  { id: 14, name: "Samsung 15W Charger", category: "electronics", price: 899, image: "images/electronics/electronics5.jpg", description: "Fast charging adapter." },

  // Tshirts (5)
  { id: 5, name: "Plain White T-shirt", category: "tshirts", price: 499, image: "images/tshirts/tshirt1.jpg", description: "Cotton slim fit." },
  { id: 6, name: "Printed Casual Tee", category: "tshirts", price: 699, image: "images/tshirts/tshirt2.jpg", description: "Trendy design." },
  { id: 15, name: "Black V-Neck Tee", category: "tshirts", price: 599, image: "images/tshirts/tshirt3.jpg", description: "Comfortable fit." },
  { id: 16, name: "Blue Round Neck Tee", category: "tshirts", price: 649, image: "images/tshirts/tshirt4.jpg", description: "Perfect for casual." },
  { id: 17, name: "Green Graphic Tee", category: "tshirts", price: 749, image: "images/tshirts/tshirt5.jpg", description: "Trendy summer wear." },

  // Watches (5)
  { id: 7, name: "Titan Analog Watch", category: "watches", price: 5499, image: "images/watches/watch1.jpg", description: "Elegant leather strap." },
  { id: 8, name: "Fastrack Smart Band", category: "watches", price: 2999, image: "images/watches/watch2.jpg", description: "Fitness tracking." },
  { id: 18, name: "Casio Digital Watch", category: "watches", price: 3499, image: "images/watches/watch3.jpg", description: "Classic digital." },
  { id: 19, name: "Timex Expedition", category: "watches", price: 3899, image: "images/watches/watch4.jpg", description: "Adventure-ready design." },
  { id: 20, name: "Noise Smartwatch", category: "watches", price: 3299, image: "images/watches/watch5.jpg", description: "Full-touch AMOLED display." }
];

// ✅ Required functions
function getAllProducts() {
  return PRODUCTS;
}

function getProductById(id) {
  return PRODUCTS.find(p => p.id === parseInt(id));
}
