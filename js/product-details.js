import { products } from "./products.js";
import { addToCart } from "./cart.js";


const productDetails =
    document.getElementById("product-details");


const params =
    new URLSearchParams(
        window.location.search
    );


const productId =
    Number(params.get("id"));


const product =
    products.find(
        item => item.id === productId
    );


if (!product) {

    productDetails.innerHTML = `

        <div class="product-not-found">

            <h2>Product Not Found</h2>

            <p>
                Sorry, the product you're looking for
                doesn't exist.
            </p>

            <a
                href="products.html"
                class="btn primary-btn"
            >
                Back to Products
            </a>

        </div>

    `;

} else {

    productDetails.innerHTML = `

        <div class="product-details-grid">

            <div class="product-details-image">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                >

            </div>


            <div class="product-details-info">

                <span class="product-category">
                    ${product.category}
                </span>


                <h1>
                    ${product.name}
                </h1>


                <div class="product-rating">

                    <span>
                        ${"★".repeat(
                            Math.floor(product.rating)
                        )}
                    </span>

                    <span>
                        ${product.rating}/5
                    </span>

                </div>


                <p class="product-details-price">
                    $${product.price.toFixed(2)}
                </p>


                <p class="product-description">
                    ${product.description}
                </p>


                <div class="product-details-actions">

                    <button
                        id="detail-add-to-cart"
                        class="btn primary-btn"
                    >

                        <i
                            class="fa-solid fa-cart-shopping"
                        ></i>

                        Add to Cart

                    </button>

                </div>

            </div>

        </div>

    `;


    const addButton =
        document.getElementById(
            "detail-add-to-cart"
        );


    if (addButton) {

        addButton.addEventListener(
            "click",
            () => {

                addToCart(product);

            }
        );

    }

}