import {
    getCart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
    updateCartBadge
}
from "./cart.js";

const cartContainer =
    document.getElementById("cart-container");

const cartSubtotal =
    document.getElementById("cart-subtotal");

const shippingCost =
    document.getElementById("shipping-cost");

const cartTotal =
    document.getElementById("cart-total");

const clearCartButton =
    document.getElementById("clear-cart");


    function renderCart() {

    const cart = getCart();

    cartContainer.innerHTML = "";


    if (cart.length === 0) {

        cartContainer.innerHTML = `

            <div class="empty-cart">

                <h2>Your cart is empty</h2>

                <p>
                    Add products to get started.
                </p>

                <a
                    href="products.html"
                    class="btn primary-btn"
                >
                    Start Shopping
                </a>

            </div>

        `;

        updateSummary();

        return;
    }


    cart.forEach(product => {

        cartContainer.innerHTML += `

            <div class="cart-item">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                >


                <div class="cart-item-info">

                    <h3>
                        ${product.name}
                    </h3>

                    <p>
                        $${Number(product.price).toFixed(2)}
                    </p>

                </div>


                <div class="quantity-controls">

                    <button
                        class="quantity-btn decrease-btn"
                        data-id="${product.id}"
                    >
                        −
                    </button>


                    <span>
                        ${product.quantity}
                    </span>


                    <button
                        class="quantity-btn increase-btn"
                        data-id="${product.id}"
                    >
                        +
                    </button>

                </div>


                <button
                    class="remove-btn"
                    data-id="${product.id}"
                >
                    <i class="fa-solid fa-trash"></i>
                </button>

            </div>

        `;

    });


    attachEvents();

    updateSummary();

}

function attachEvents() {

    document
        .querySelectorAll(".increase-btn")
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    increaseQuantity(
                        Number(button.dataset.id)
                    );

                    renderCart();

                }
            );

        });


    document
        .querySelectorAll(".decrease-btn")
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    decreaseQuantity(
                        Number(button.dataset.id)
                    );

                    renderCart();

                }
            );

        });


    document
        .querySelectorAll(".remove-btn")
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    removeFromCart(
                        Number(button.dataset.id)
                    );

                    renderCart();

                }
            );

        });

}

function updateSummary() {

    const cart = getCart();


    const subtotal =
        cart.reduce(
            (total, product) =>
                total +
                Number(product.price) *
                product.quantity,
            0
        );


    const shipping =
        subtotal > 0 ? 10 : 0;


    const total =
        subtotal + shipping;


    cartSubtotal.textContent =
        `$${subtotal.toFixed(2)}`;


    shippingCost.textContent =
        `$${shipping.toFixed(2)}`;


    cartTotal.textContent =
        `$${total.toFixed(2)}`;

}


clearCartButton.addEventListener(
    "click",
    () => {

        const cart = getCart();


        if (cart.length === 0) {
            return;
        }


        const confirmed =
            confirm(
                "Are you sure you want to clear your cart?"
            );


        if (!confirmed) {
            return;
        }


        clearCart();

        renderCart();

    }
);

renderCart();

updateCartBadge();