// ===============================
// 1. Products Data
// ===============================

const products = [
    {
        id: 1,
        name: "Classic White T-Shirt",
        price: 25,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
    },
    {
        id: 2,
        name: "Black Casual Hoodie",
        price: 55,
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500"
    },
    {
        id: 3,
        name: "Modern Denim Jacket",
        price: 75,
        image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=500"
    },
    {
        id: 4,
        name: "Urban Sneakers",
        price: 90,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    }
];


// ===============================
// 2. Display Featured Products
// ===============================

const featuredProducts = document.getElementById("featured-products");

if (featuredProducts) {

    featuredProducts.innerHTML = products.map(product => `
        <div class="product-card">

            <img src="${product.image}" alt="${product.name}">

            <div class="product-info">

                <h3>${product.name}</h3>

                <p>$${product.price.toFixed(2)}</p>

                <button onclick="addToCart(${product.id})">
                    ADD TO CART
                </button>

            </div>

        </div>
    `).join("");

}

// ===============================
// Display All Shop Products
// ===============================

const shopProducts = document.getElementById("shop-products");
const productSearch = document.getElementById("product-search");

function displayShopProducts(items) {

    if (!shopProducts) return;

    if (items.length === 0) {
        shopProducts.innerHTML = "<p>No products found.</p>";
        return;
    }

    shopProducts.innerHTML = items.map(product => `
        <div class="product-card">

            <img src="${product.image}" alt="${product.name}">

            <div class="product-info">

                <h3>${product.name}</h3>

                <p>$${product.price.toFixed(2)}</p>

                <button onclick="addToCart(${product.id})">
                    ADD TO CART
                </button>

            </div>

        </div>
    `).join("");

}

if (shopProducts) {

    displayShopProducts(products);

}

if (productSearch) {

    productSearch.addEventListener("input", function() {

        const searchValue = this.value.toLowerCase();

        const filteredProducts = products.filter(product =>
            product.name.toLowerCase().includes(searchValue)
        );

        displayShopProducts(filteredProducts);

    });

}


// ===============================
// 3. Shopping Cart
// ===============================

let cart = JSON.parse(localStorage.getItem("novaCart")) || [];

function updateCartCount() {

    const cartCount = document.getElementById("cart-count");

    if (cartCount) {

        const totalItems = cart.reduce(
            (total, item) => total + item.quantity,
            0
        );

        cartCount.textContent = totalItems;

    }

}

function addToCart(productId) {

    const product = products.find(item => item.id === productId);

    if (!product) return;

    const existingProduct = cart.find(
        item => item.id === productId
    );

    if (existingProduct) {

        existingProduct.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }

    localStorage.setItem("novaCart", JSON.stringify(cart));

    updateCartCount();

    alert(product.name + " added to your cart!");

}


// ===============================
// 4. Mobile Navigation Menu
// ===============================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function() {

        navLinks.classList.toggle("show");

    });

}


// ===============================
// 5. Initialize Cart
// ===============================

updateCartCount();

// ===============================
// 6. Shopping Cart Page
// ===============================

function renderCartPage() {

    const cartItems = document.getElementById("cart-items");

    if (!cartItems) return;

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <div class="empty-cart">
                <h3>Your cart is empty!</h3>
                <p>Discover our latest fashion collection.</p>
                <a href="shop.html" class="btn">START SHOPPING</a>
            </div>
        `;

    } else {

        cartItems.innerHTML = cart.map(item => `

            <div class="cart-item">

                <img src="${item.image}" alt="${item.name}">

                <div class="cart-item-info">

                    <h3>${item.name}</h3>

                    <p>$${item.price.toFixed(2)}</p>

                    <div class="quantity-controls">

                        <button onclick="changeQuantity(${item.id}, -1)">
                            -
                        </button>

                        <span>${item.quantity}</span>

                        <button onclick="changeQuantity(${item.id}, 1)">
                            +
                        </button>

                    </div>

                    <button class="remove-btn"
                        onclick="removeFromCart(${item.id})">
                        REMOVE
                    </button>

                </div>

                <div class="cart-item-price">
                    $${(item.price * item.quantity).toFixed(2)}
                </div>

            </div>

        `).join("");

    }

    calculateCartTotal();

}


// ===============================
// 7. Change Product Quantity
// ===============================

function changeQuantity(productId, amount) {

    const item = cart.find(product => product.id === productId);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {

        cart = cart.filter(product => product.id !== productId);

    }

    localStorage.setItem("novaCart", JSON.stringify(cart));

    updateCartCount();

    renderCartPage();

}


// ===============================
// 8. Remove Product
// ===============================

function removeFromCart(productId) {

    cart = cart.filter(item => item.id !== productId);

    localStorage.setItem("novaCart", JSON.stringify(cart));

    updateCartCount();

    renderCartPage();

}


// ===============================
// 9. Calculate Total
// ===============================

function calculateCartTotal() {

    const subtotalElement = document.getElementById("cart-subtotal");
    const shippingElement = document.getElementById("cart-shipping");
    const totalElement = document.getElementById("cart-total");

    if (!subtotalElement || !shippingElement || !totalElement) {
        return;
    }

    const subtotal = cart.reduce(
        (total, item) => total + (item.price * item.quantity),
        0
    );

    const shipping = subtotal === 0 ? 0 : 10;

    const total = subtotal + shipping;

    subtotalElement.textContent = "$" + subtotal.toFixed(2);

    shippingElement.textContent = "$" + shipping.toFixed(2);

    totalElement.textContent = "$" + total.toFixed(2);

}


// ===============================
// 10. Initialize Cart Page
// ===============================

renderCartPage();

// ===============================
// 11. Contact Form Validation
// ===============================

const contactForm = document.getElementById("contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        const fields = ["name", "email", "subject", "message"];

        let isValid = true;

        fields.forEach(field => {

            document.getElementById(field + "-error").textContent = "";

            document.getElementById(field).classList.remove("invalid");

        });

        document.getElementById("form-success").textContent = "";

        function showError(field, error) {

            document.getElementById(field + "-error").textContent = error;

            document.getElementById(field).classList.add("invalid");

            isValid = false;

        }

        if (name.length < 3) {
            showError("name", "Name must contain at least 3 characters.");
        }

        if (!emailPattern.test(email)) {
            showError("email", "Please enter a valid email address.");
        }

        if (subject.length < 3) {
            showError("subject", "Subject must contain at least 3 characters.");
        }

        if (message.length < 10) {
            showError("message", "Message must contain at least 10 characters.");
        }

        if (isValid) {

            document.getElementById("form-success").textContent =
                "Your message has been submitted successfully!";

            contactForm.reset();

        }

    });

}
