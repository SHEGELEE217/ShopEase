import {
    showToast
} from "./notifications.js";

const CART_KEY = "cart";


export function getCart() {

    return JSON.parse(
        localStorage.getItem(CART_KEY)
    ) || [];

}


export function saveCart(cart) {

    localStorage.setItem(
        CART_KEY,
        JSON.stringify(cart)
    );

}


export function addToCart(product) {

    const cart = getCart();


    const existingProduct =
        cart.find(item => item.id === product.id);


    if (existingProduct) {

        existingProduct.quantity += 1;

    } else {

        cart.push({

            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1

        });

    }


    saveCart(cart);

    updateCartBadge();

    showToast(
    `${product.name} added to cart!`
);

}


export function removeFromCart(id) {

    const cart =
        getCart().filter(
            product => product.id !== id
        );


    saveCart(cart);

    updateCartBadge();

}


export function increaseQuantity(id) {

    const cart = getCart();


    const product =
        cart.find(item => item.id === id);


    if (product) {

        product.quantity += 1;

    }


    saveCart(cart);

    updateCartBadge();

}


export function decreaseQuantity(id) {

    const cart = getCart();


    const product =
        cart.find(item => item.id === id);


    if (!product) {
        return;
    }


    if (product.quantity > 1) {

        product.quantity -= 1;

    } else {

        const updatedCart =
            cart.filter(
                item => item.id !== id
            );

        saveCart(updatedCart);

        updateCartBadge();

        return;
    }


    saveCart(cart);

    updateCartBadge();

}


export function clearCart() {

    localStorage.removeItem(CART_KEY);

    updateCartBadge();

}


export function getCartCount() {

    const cart = getCart();


    return cart.reduce(
        (total, product) =>
            total + product.quantity,
        0
    );

}


export function updateCartBadge() {

    const badge =
        document.getElementById("cart-count");


    if (!badge) {
        return;
    }


    badge.textContent =
        getCartCount();

}

// localStorage.removeItem("cart");

