import {
    addToCart
} from "./cart.js";

// Load cart from Local Storage
let cart =
    JSON.parse(localStorage.getItem("cart")) || [];

console.log(cart);
console.log("welcome to ShopEase");    

console.log(cart);
console.log("welcome to ShopEase");

let websiteName = "ShopEase";
console.log(websiteName);

let productName = "Wireless Headphones";
let price = 89.99;

console.log(productName);
console.log(price);

let products = [
    'Headphones',
    'shoes',
    'laptop',
    'phones',
]
console.log(products)

let product = {
    name: "Wireless headphones",
    price: 89.99,
    categories: "Electronics"
};
console.log(product)

console.log(product.name);
console.log(product.price);

const productsa = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 89.99,
        image: "images/product1.jpg"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 120.00,
        image: "images/product2.jpg"
    },
    {
        id: 3,
        name: "Running Sneakers",
        price: 75.00,
        image: "images/product3.jpg"
    }
];

let studentName = "shegelee";
let age = 20;
let isDeveloper = true;

console.log(studentName);
console.log(age);
console.log(isDeveloper);

let laptop = {
    brand: "HP",
    ram: "16GB",
    storage: "512GB SSD"
};

console.log(laptop);

let phone = {
    brand: "REDIMI",
    model: "15C",
    color: "blue",
    price: "120$",
};

console.log(phone);

const heroTitle = document.getElementById("hero-title");

if (heroTitle) {
    heroTitle.innerHTML = "Welcome To ShopEase";

    heroTitle.style.color = "#2563eb";
    heroTitle.style.fontSize = "4rem";

    heroTitle.addEventListener("click", function () {
        alert("Welcome To ShopEase!");
    });
}


const shopButton = document.getElementById("shop-btn");

if (shopButton) {
    shopButton.addEventListener("click", function (event) {
        event.preventDefault();
        alert("product page coming soon");
    });
}


const background = document.getElementById("change-bg-btn");

if (background) {
    background.addEventListener("click", function () {
        alert("background changed");
    });
}

const cartButtons =
    document.querySelectorAll(".add-to-cart");


cartButtons.forEach(button => {

    button.addEventListener("click", function () {

        const product = {

            id: Number(
                button.dataset.id
            ),

            name:
                button.dataset.name,

            price: Number(
                button.dataset.price
            ),

            image:
                button.dataset.image || ""

        };


        addToCart(product);

    });

});

const students = [
    { id: 1, name: "john"},
    { id: 2, name: "rebecca"},
    { id: 3, name: "peter"},
];

const student = students.find(item => item.id === 2);
console.log(student);


// ================= WISHLIST =================

let wishlist =
    JSON.parse(localStorage.getItem("wishlist")) || [];


// ================= WISHLIST BADGE =================

function updateWishlistBadge() {

    const badge =
        document.getElementById("wishlist-count");

    if (!badge) {
        return;
    }

    badge.textContent = wishlist.length;

}


// ================= WISHLIST BUTTONS =================

const wishlistButtons =
    document.querySelectorAll(".wishlist-btn");


wishlistButtons.forEach(button => {

    button.addEventListener("click", function () {

        const productId =
            Number(button.dataset.id);


        const existingProduct =
            wishlist.find(
                item => item.id === productId
            );


        if (existingProduct) {

            // Remove from wishlist

            wishlist =
                wishlist.filter(
                    item => item.id !== productId
                );

        } else {

            // Available products

            const products = [

                {
                    id: 1,
                    name: "Wireless Headphones",
                    price: 89.99,
                    image: "images/product1.jpg",
                    category: "Electronics"
                },

                {
                    id: 2,
                    name: "Smart Watch",
                    price: 120.00,
                    image: "images/product2.jpg",
                    category: "Electronics"
                },

                {
                    id: 3,
                    name: "Running Sneakers",
                    price: 75.00,
                    image: "images/product3.jpg",
                    category: "Fashion"
                },

                {
                    id: 4,
                    name: "Perfume",
                    price: 40.00,
                    image: "images/product4.jpg",
                    category: "Fashion"
                }

            ];


            const product =
                products.find(
                    item => item.id === productId
                );


            if (product) {

                wishlist.push(product);

            }

        }


        // Save wishlist

        localStorage.setItem(
          "wishlist",
         JSON.stringify(wishlist)
        );

        updateHomeWishlistButtons();

        window.dispatchEvent(
        new Event("wishlistUpdated")
        );

    });

});


// ================= UPDATE HEARTS =================

function updateHomeWishlistButtons() {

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


// ================= INITIALIZE =================

updateHomeWishlistButtons();
updateWishlistBadge();


































































































