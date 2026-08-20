import { addToCart } from "./cart.js";

export const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 89.99,
        quantity: 1,
        category: "Electronics",
        image: "images/product1.jpg",
        description:
            "Enjoy immersive sound with these comfortable wireless headphones.",
        rating: 4.5
    },

    {
        id: 2,
        name: "Smart Watch",
        price: 120.00,
        category: "Electronics",
        image: "images/product2.jpg",
        description:
            "Track your fitness, notifications, and daily activities with this modern smart watch.",
        rating: 4.7
    },

    {
        id: 3,
        name: "Running Sneakers",
        price: 75.00,
        category: "Fashion",
        image: "images/product3.jpg",
        description:
            "Lightweight running sneakers designed for everyday comfort and performance.",
        rating: 4.3
    },

    {
        id: 4,
        name: "Perfume",
        price: 40.00,
        category: "Fashion",
        image: "images/product4.jpg",
        description: "A beautiful fragrance for everyday use.",
        rating: 4.4
    },

    {
        id: 5,
        name: "Classic Sunglasses",
        price: 45.00,
        category: "Fashion",
        image: "images/product5.jpg",
        description:
            "Classic sunglasses with a clean design for everyday style.",
        rating: 4.2
    },

    {
        id: 6,
        name: "Mechanical Keyboard",
        price: 95.00,
        category: "Electronics",
        image: "images/product6.jpg",
        description:
            "A responsive mechanical keyboard designed for productivity and gaming.",
        rating: 4.8
    },

    {
        id: 7,
        name: "Cotton T-Shirt",
        price: 30.00,
        category: "Fashion",
        image: "images/product7.jpg",
        description: "A comfortable cotton T-shirt for everyday wear.",
        rating: 4.1
    },

    {
        id: 8,
        name: "Hand Bags",
        price: 25.00,
        category: "Fashion",
        image: "images/product8.jpg",
        description: "A stylish handbag for everyday use.",
        rating: 4.2
    },

    {
        id: 9,
        name: "Television",
        price: 100.00,
        category: "Home",
        image: "images/product9.jpg",
        description: "A modern television for your home entertainment.",
        rating: 4.3
    },

    {
        id: 10,
        name: "Leather Backpack",
        price: 65.00,
        category: "Fashion",
        image: "images/product10.jpg",
        description:
            "A stylish and durable backpack suitable for work, travel, and everyday use.",
        rating: 4.6
    },

     {
        id: 11,
        name: "Home Theatre",
        price: 50.00,
        category: "Home",
        image: "images/product11.jpg",
        description:
            "A integrated entertainment setup designed to replicate the immersive audio and visual experience.",
        rating: 4.9
    },

    {
        id: 12,
        name: "Refrigerator",
        price: 250.00,
        category: "Home",
        image: "images/product12.jpg",
        description:
            "An essential kitchen appliance that keeps food and drinks fresh by maintaining a cold, temperature controlled enviroment.",
        rating: 4.1
    }
];

let wishlist =
    JSON.parse(localStorage.getItem("wishlist")) || [];

let currentCategory = "All";
let searchTerm = "";

const productsContainer =
    document.getElementById("products-container");

function displayProducts(productList = products) {

    productsContainer.innerHTML = "";

    if (productList.length === 0) {
        productsContainer.innerHTML = `
            <p class="no-products">
                No products found.
            </p>
        `;
        return;
    }

    productList.forEach(product => {

        productsContainer.innerHTML += `
            <div class="product-card">

                <div class="product-image">

                    <img
                        src="${product.image}"
                        alt="${product.name}"
                    >

                    <button
                     class="wishlist-btn"
                     data-id="${product.id}"
                     aria-label="Add ${product.name} to wishlist"
                    >
                     <span class="wishlist-heart">♡</span>
                    </button>
                </div>

                <div class="product-info">

                    <span class="product-category">
                        ${product.category}
                    </span>

                    <h3>
                        ${product.name}
                    </h3>

                    <p class="price">
                        $${product.price.toFixed(2)}
                    </p>

                    <a
                        href="product-details.html?id=${product.id}"
                        class="view-details-btn"
                    >
                        View Details
                    </a>

                    <button
                        class="btn primary-btn add-to-cart"
                        data-id="${product.id}"
                    >
                        Add to Cart
                    </button>

                </div>

            </div>
        `;
    });

    document
        .querySelectorAll(".add-to-cart")
        .forEach(button => {

            button.addEventListener("click", () => {

                const productId =
                    Number(button.dataset.id);

                const product =
                    products.find(
                        item => item.id === productId
                    );

                if (product) {
                    addToCart(product);
                    alert(`${product.name} added to cart!`);
                }

            });

        });

    addWishlistEvents();
    updateWishlistButtons();
}

function filterProducts() {

    const filteredProducts =
        products.filter(product => {

            const matchesCategory =
                currentCategory === "All" ||
                product.category === currentCategory;

            const matchesSearch =
                product.name
                    .toLowerCase()
                    .includes(searchTerm.toLowerCase());

            return matchesCategory && matchesSearch;
        });

    displayProducts(filteredProducts);
}

const searchInput =
    document.getElementById("product-search");

if (searchInput) {

    searchInput.addEventListener("input", function () {

        searchTerm = this.value;

        filterProducts();

    });

}

const categoryButtons =
    document.querySelectorAll(".category-btn");

categoryButtons.forEach(button => {

    button.addEventListener("click", function () {

        categoryButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        currentCategory =
            this.dataset.category;

        filterProducts();

    });

});

function toggleWishlist(productId) {

    const existingProduct =
        wishlist.find(
            item => item.id === productId
        );


    if (existingProduct) {

        wishlist =
            wishlist.filter(
                item => item.id !== productId
            );

    } else {

        const product =
            products.find(
                item => item.id === productId
            );

        if (!product) {
            return;
        }

        wishlist.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            category: product.category
        });

    }


    localStorage.setItem(
        "wishlist",
        JSON.stringify(wishlist)
    );


    updateWishlistButtons();


    // Tell main.js that the wishlist changed

    window.dispatchEvent(
        new Event("wishlistUpdated")
    );

}

function addWishlistEvents() {

    const wishlistButtons =
        document.querySelectorAll(".wishlist-btn");

    wishlistButtons.forEach(button => {

        button.addEventListener("click", () => {

            const productId =
                Number(button.dataset.id);

            toggleWishlist(productId);

        });

    });
}

function updateWishlistButtons() {

    const wishlistButtons =
        document.querySelectorAll(".wishlist-btn");

    wishlistButtons.forEach(button => {

        const productId =
            Number(button.dataset.id);

        const heart =
          button.querySelector(".wishlist-heart");

        const isInWishlist =
            wishlist.some(
                item => item.id === productId
            );


            if (isInWishlist) {

                heart.textContent = "♥";

             } else {

             heart.textContent = "♡";

            }
    });
}

if (productsContainer) {
    displayProducts();
}