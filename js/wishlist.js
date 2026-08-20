let savedWishlist =
    JSON.parse(localStorage.getItem("wishlist")) || [];

const wishlistContainer =
    document.getElementById("wishlist-container");


function displayWishlist() {

    wishlistContainer.innerHTML = "";


    if (savedWishlist.length === 0) {

        wishlistContainer.innerHTML = `

            <div class="empty-wishlist">

                <i class="fa-regular fa-heart"></i>

                <h2>Your wishlist is empty</h2>

                <p>
                    Save products you love and find them here later.
                </p>

                <a
                    href="products.html"
                    class="btn primary-btn"
                >
                    Explore Products
                </a>

            </div>

        `;

        return;
    }


    savedWishlist.forEach(product => {

        wishlistContainer.innerHTML += `

            <div class="product-card">

                <div class="product-image">

                    <img
                        src="${product.image}"
                        alt="${product.name}"
                    >

                </div>


                <div class="product-info">

                    <span class="product-category">
                        ${product.category}
                    </span>

                    <h3>
                        ${product.name}
                    </h3>

                    <p class="price">
                        $${Number(product.price).toFixed(2)}
                    </p>


                    <div class="wishlist-actions">

                        <button
                            class="btn primary-btn wishlist-cart-btn"
                            data-id="${product.id}"
                        >
                            Add to Cart
                        </button>

                        <button
                            class="remove-wishlist-btn"
                            data-id="${product.id}"
                        >
                            <i class="fa-solid fa-trash"></i>
                        </button>

                    </div>

                </div>

            </div>

        `;

    });


    addWishlistPageEvents();

}

function removeFromWishlist(id) {

    savedWishlist = savedWishlist.filter(
        product => product.id !== id
    );

    localStorage.setItem(
        "wishlist",
        JSON.stringify(savedWishlist)
    );

    displayWishlist();

}

function addWishlistItemToCart(id) {

    const product =
        savedWishlist.find(
            item => item.id === id
        );

    if (!product) {
        return;
    }


    let cart =
        JSON.parse(localStorage.getItem("cart")) || [];


    const existingProduct =
        cart.find(item => item.id === id);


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


    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    alert(`${product.name} added to cart!`);

}
 function addWishlistPageEvents() {

    const removeButtons =
        document.querySelectorAll(
            ".remove-wishlist-btn"
        );


    removeButtons.forEach(button => {

        button.addEventListener("click", () => {

            const id =
                Number(button.dataset.id);

            removeFromWishlist(id);

        });

    });


    const cartButtons =
        document.querySelectorAll(
            ".wishlist-cart-btn"
        );


    cartButtons.forEach(button => {

        button.addEventListener("click", () => {

            const id =
                Number(button.dataset.id);

            addWishlistItemToCart(id);

        });

    });

}
displayWishlist();

export function updateWishlistBadge() {

    const badge =
        document.getElementById(
            "wishlist-count"
        );


    if (!badge) {
        return;
    }


    const wishlist =
        JSON.parse(
            localStorage.getItem("wishlist")
        ) || [];


    badge.textContent =
        wishlist.length;

}

updateWishlistBadge();