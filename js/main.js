import {
    updateCartBadge
}
from "./cart.js";


document.addEventListener(
    "DOMContentLoaded",
    () => {

        updateCartBadge();
        updateWishlistBadge();

    }
);


// ================= WISHLIST BADGE =================

function updateWishlistBadge() {

    const badge =
        document.getElementById("wishlist-count");

    if (!badge) {
        return;
    }

    const wishlist =
        JSON.parse(
            localStorage.getItem("wishlist")
        ) || [];

    badge.textContent = wishlist.length;

}


// Listen for wishlist changes

window.addEventListener(
    "wishlistUpdated",
    updateWishlistBadge
);


// ================= MOBILE MENU =================

const menuToggle =
    document.getElementById("menu-toggle");

const navLinks =
    document.querySelector(".nav-links");


if (menuToggle && navLinks) {

    menuToggle.addEventListener(
        "click",
        () => {

            const isOpen =
                navLinks.classList.toggle("active");


            menuToggle.setAttribute(
                "aria-expanded",
                isOpen
            );

        }
    );

}

// ================footer-year===================

const currentYear =
    document.getElementById("current-year");


if (currentYear) {

    currentYear.textContent =
        new Date().getFullYear();

}


// ==============================

import {
    showToast
} from "./notifications.js";


const newsletterForm =
    document.getElementById(
        "newsletter-form"
    );


if (newsletterForm) {

    newsletterForm.addEventListener(
        "submit",
        event => {

            event.preventDefault();


            const email =
                document
                    .getElementById(
                        "newsletter-email"
                    )
                    .value
                    .trim();


            if (!email) {
                return;
            }


            showToast(
                "Thanks for subscribing!"
            );


            newsletterForm.reset();

        }
    );

}

