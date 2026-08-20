let cart =
    JSON.parse(localStorage.getItem("cart")) || [];
    
    
 const checkoutForm =
    document.getElementById("checkout-form");

const checkoutItems =
    document.getElementById("checkout-items");

const checkoutSubtotal =
    document.getElementById("checkout-subtotal");

const checkoutShipping =
    document.getElementById("checkout-shipping");

const checkoutTotal =
    document.getElementById("checkout-total");

    function displayCheckoutItems() {

    checkoutItems.innerHTML = "";


    if (cart.length === 0) {

        checkoutItems.innerHTML = `
            <p>Your cart is empty.</p>

            <a href="products.html">
                Continue Shopping
            </a>
        `;

        return;
    }


    cart.forEach(product => {

        checkoutItems.innerHTML += `

            <div class="checkout-item">

                <div>

                    <strong>
                        ${product.name}
                    </strong>

                    <p>
                        Qty: ${product.quantity}
                    </p>

                </div>

                <span>
                    $${(
                        Number(product.price) *
                        product.quantity
                    ).toFixed(2)}
                </span>

            </div>

        `;

    });

}

function calculateCheckoutTotal() {

    let subtotal = 0;


    cart.forEach(product => {

        subtotal +=
            Number(product.price) *
            product.quantity;

    });


    const shipping =
        subtotal > 0 ? 10 : 0;


    const total =
        subtotal + shipping;


    checkoutSubtotal.textContent =
        `$${subtotal.toFixed(2)}`;


    checkoutShipping.textContent =
        `$${shipping.toFixed(2)}`;


    checkoutTotal.textContent =
        `$${total.toFixed(2)}`;

}

checkoutForm.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();


        // Clear previous errors

        document
            .querySelectorAll(".error-message")
            .forEach(error => {

                error.textContent = "";

            });


        const name =
            document
                .getElementById("full-name")
                .value
                .trim();


        const email =
            document
                .getElementById("email")
                .value
                .trim();


        const phone =
            document
                .getElementById("phone")
                .value
                .trim();


        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


        const phonePattern =
            /^[0-9+\-\s]{7,15}$/;


        if (name.length < 3) {

            document
                .getElementById("name-error")
                .textContent =
                "Please enter your full name.";

            return;

        }


        if (!emailPattern.test(email)) {

            document
                .getElementById("email-error")
                .textContent =
                "Please enter a valid email address.";

            return;

        }


        if (!phonePattern.test(phone)) {

            document
                .getElementById("phone-error")
                .textContent =
                "Please enter a valid phone number.";

            return;

        }


        if (cart.length === 0) {

            alert(
                "Your cart is empty."
            );

            return;

        }


        placeOrder(name, email);

    }
);

function placeOrder(name, email) {

    const order = {

        id:
            "ORD-" +
            Date.now(),

        customer: {

            name: name,
            email: email

        },

        items: cart,

        createdAt:
            new Date().toISOString()

    };


    localStorage.setItem(
        "lastOrder",
        JSON.stringify(order)
    );


    localStorage.removeItem("cart");


    window.location.href =
        "order-confirmation.html";

}

displayCheckoutItems();

calculateCheckoutTotal();
