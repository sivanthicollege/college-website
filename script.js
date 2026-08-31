"use strict";

const WHATSAPP_NUMBER = "9489853763";

const products = [
  {
    id: 1,
    name: "Chicken Masala",
    weight: "1 kg",
    price: 500,
    icon: "🍗"
  },
  {
    id: 2,
    name: "Fish Masala",
    weight: "1 kg",
    price: 500,
    icon: "🐟"
  },
  {
    id: 3,
    name: "Mutton Masala",
    weight: "1 kg",
    price: 500,
    icon: "🥩"
  },
  {
    id: 4,
    name: "Yogii Kulambu Masala",
    weight: "1 kg",
    price: 400,
    icon: "🌶️"
  },
  {
    id: 5,
    name: "Karupatti",
    weight: "1 kg",
    price: 500,
    icon: "🍯"
  },
  {
    id: 6,
    name: "Kadalamittai",
    weight: "1 kg",
    price: 250,
    icon: "🥜"
  }
];

let cart = [];

document.addEventListener("DOMContentLoaded", function () {
  const productList = document.getElementById("productList");
  const cartItems = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");
  const orderForm = document.getElementById("orderForm");

  function displayProducts() {
    if (!productList) return;

    productList.innerHTML = products.map(function (product) {
      return `
        <div class="product-card">
          <div class="product-image">
            ${product.icon}
          </div>

          <div class="product-content">
            <h3>${product.name}</h3>

            <p class="product-weight">
              ${product.weight}
            </p>

            <p class="product-price">
              ₹${product.price}
            </p>

            <button
              type="button"
              class="add-cart-button"
              data-id="${product.id}"
            >
              Add to Cart
            </button>
          </div>
        </div>
      `;
    }).join("");
  }

  function calculateTotal() {
    return cart.reduce(function (total, item) {
      return total + item.price * item.quantity;
    }, 0);
  }

  function displayCart() {
    if (!cartItems || !cartTotal) return;

    if (cart.length === 0) {
      cartItems.innerHTML = `
        <p class="empty-cart">
          Your cart is empty.
        </p>
      `;

      cartTotal.textContent = "0";
      return;
    }

    cartItems.innerHTML = cart.map(function (item) {
      const itemTotal = item.price * item.quantity;

      return `
        <div class="cart-row">
          <div class="cart-row-info">
            <h4>${item.name}</h4>

            <p>
              ₹${item.price} x ${item.quantity}
              = ₹${itemTotal}
            </p>
          </div>

          <div class="quantity-controls">
            <button
              type="button"
              class="decrease-button"
              data-id="${item.id}"
            >
              −
            </button>

            <strong>${item.quantity}</strong>

            <button
              type="button"
              class="increase-button"
              data-id="${item.id}"
            >
              +
            </button>

            <button
              type="button"
              class="remove-button"
              data-id="${item.id}"
            >
              Remove
            </button>
          </div>
        </div>
      `;
    }).join("");

    cartTotal.textContent = calculateTotal();
  }

  function addToCart(productId) {
    const product = products.find(function (item) {
      return item.id === productId;
    });

    if (!product) return;

    const existingProduct = cart.find(function (item) {
      return item.id === productId;
    });

    if (existingProduct) {
      existingProduct.quantity++;
    } else {
      cart.push({
        ...product,
        quantity: 1
      });
    }

    displayCart();
  }

  function increaseQuantity(productId) {
    const item = cart.find(function (product) {
      return product.id === productId;
    });

    if (!item) return;

    item.quantity++;
    displayCart();
  }

  function decreaseQuantity(productId) {
    const item = cart.find(function (product) {
      return product.id === productId;
    });

    if (!item) return;

    if (item.quantity > 1) {
      item.quantity--;
    } else {
      cart = cart.filter(function (product) {
        return product.id !== productId;
      });
    }

    displayCart();
  }

  function removeFromCart(productId) {
    cart = cart.filter(function (product) {
      return product.id !== productId;
    });

    displayCart();
  }

  function createOrderDetails() {
    return cart.map(function (item, index) {
      return (
        `${index + 1}. ${item.name}\n` +
        `Quantity: ${item.quantity} x ${item.weight}\n` +
        `Price: ₹${item.price * item.quantity}`
      );
    }).join("\n\n");
  }

  if (productList) {
    productList.addEventListener("click", function (event) {
      const button = event.target.closest(".add-cart-button");

      if (!button) return;

      const productId = Number(button.dataset.id);
      addToCart(productId);
    });
  }

  if (cartItems) {
    cartItems.addEventListener("click", function (event) {
      const button = event.target.closest("button");

      if (!button) return;

      const productId = Number(button.dataset.id);

      if (button.classList.contains("increase-button")) {
        increaseQuantity(productId);
      }

      if (button.classList.contains("decrease-button")) {
        decreaseQuantity(productId);
      }

      if (button.classList.contains("remove-button")) {
        removeFromCart(productId);
      }
    });
  }

  if (orderForm) {
    orderForm.addEventListener("submit", function (event) {
      event.preventDefault();

      if (cart.length === 0) {
        alert("Please add at least one product to your cart.");
        return;
      }

      if (WHATSAPP_NUMBER === "91XXXXXXXXXX") {
        alert("Please enter your WhatsApp number in script.js.");
        return;
      }

      const customerName =
        document.getElementById("customerName").value.trim();

      const customerPhone =
        document.getElementById("customerPhone").value.trim();

      const customerAddress =
        document.getElementById("customerAddress").value.trim();

      const paymentMethod =
        document.getElementById("paymentMethod").value;

      const message =
        "Hello Man Vaasam,\n\n" +
        "I would like to place an order.\n\n" +
        "ORDER DETAILS:\n\n" +
        createOrderDetails() +
        "\n\n" +
        "TOTAL AMOUNT: ₹" +
        calculateTotal() +
        "\n\n" +
        "CUSTOMER DETAILS:\n\n" +
        "Name: " +
        customerName +
        "\n" +
        "Mobile Number: " +
        customerPhone +
        "\n" +
        "Delivery Address: " +
        customerAddress +
        "\n" +
        "Payment Method: " +
        paymentMethod +
        "\n\n" +
        "Thank you.";

      const whatsappURL =
        "https://wa.me/" +
        WHATSAPP_NUMBER +
        "?text=" +
        encodeURIComponent(message);

      window.open(whatsappURL, "_blank");
    });
  }

  displayProducts();
  displayCart();
});