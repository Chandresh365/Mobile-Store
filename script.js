const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("search");
const filterSelect = document.getElementById("filter");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const themeBtn = document.getElementById("themeBtn");

const modal = document.getElementById("productModal");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalBrand = document.getElementById("modalBrand");
const modalPrice = document.getElementById("modalPrice");
const modalCartBtn = document.getElementById("modalCartBtn");
const closeModal = document.querySelector(".close");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function updateCartCount() {
    cartCount.textContent = cart.length;
}

function renderProducts(productList) {

    productGrid.innerHTML = "";

    productList.forEach(product => {

        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}" loading="lazy">

            <div class="card-content">

                <h3>${product.name}</h3>

                <p class="brand">${product.brand}</p>

                <p class="price">
                    ₹${product.price.toLocaleString()}
                </p>

                <button onclick="showProduct(${product.id})">
                    View Details
                </button>

            </div>
        `;

        productGrid.appendChild(card);

    });

}

function showProduct(id) {

    const product = products.find(
        item => item.id === id
    );

    modalImage.src = product.image;
    modalTitle.textContent = product.name;
    modalBrand.textContent = `Brand: ${product.brand}`;
    modalPrice.textContent =
        `Price: ₹${product.price.toLocaleString()}`;

    modal.style.display = "flex";

    modalCartBtn.onclick = () => {
        addToCart(id);
    };

}

closeModal.addEventListener("click", () => {
    modal.style.display = "none";
});

window.addEventListener("click", (e) => {

    if (e.target === modal) {
        modal.style.display = "none";
    }

});

function addToCart(id) {

    const product = products.find(
        item => item.id === id
    );

    cart.push(product);

    saveCart();

    renderCart();

    updateCartCount();

    alert(product.name + " added to cart");

}

function removeFromCart(index) {

    cart.splice(index, 1);

    saveCart();

    renderCart();

    updateCartCount();

}

function renderCart() {

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML =
            "<p>Your cart is empty.</p>";

        return;
    }

    cart.forEach((item, index) => {

        const div = document.createElement("div");

        div.className = "cart-item";

        div.innerHTML = `
            <div>
                <h3>${item.name}</h3>
                <p>₹${item.price.toLocaleString()}</p>
            </div>

            <button
                class="remove-btn"
                onclick="removeFromCart(${index})">
                Remove
            </button>
        `;

        cartItems.appendChild(div);

    });

}

function filterProducts() {

    const searchText =
        searchInput.value.toLowerCase();

    const category =
        filterSelect.value;

    const filtered = products.filter(product => {

        const matchSearch =
            product.name
            .toLowerCase()
            .includes(searchText);

        const matchCategory =
            category === "All"
            ||
            product.category === category;

        return matchSearch && matchCategory;

    });

    renderProducts(filtered);

}

searchInput.addEventListener(
    "input",
    filterProducts
);

filterSelect.addEventListener(
    "change",
    filterProducts
);

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        themeBtn.textContent = "☀️";

    } else {

        themeBtn.textContent = "🌙";

    }

});

renderProducts(products);
renderCart();
updateCartCount();