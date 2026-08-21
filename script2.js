document.addEventListener("DOMContentLoaded", function () {

    // 1. Product Buttons (Har us page par chalega jahan product cards honge)
    let buttons = document.querySelectorAll(".product-card button");

    buttons.forEach(function (button) {
        button.addEventListener("click", function () {
            button.innerText = "ADDED ✓";
            button.style.backgroundColor = "#a05a68";
            button.style.color = "white";
        });
    });

    // 2. Wishlist Icon Toggle
    let wishlist = document.querySelector(".wishlist-icon");

    if (wishlist) {
        wishlist.addEventListener("click", function (e) {
            
            // e.preventDefault();

            if (wishlist.innerText === "♡") {
                wishlist.innerText = "♥";
                wishlist.style.color = "#a05a68";
            } else {
                wishlist.innerText = "♡";
                wishlist.style.color = "";
            }
        });
    }

    // 3. Cart Icon Alert
    let cart = document.querySelector(".cart-icon");

    if (cart) {
        cart.addEventListener("click", function () {
            alert("Your cart is ready!");
        });
    }

    // 4. Search Icon Alert
    let search = document.querySelector(".search-icon");

    if (search) {
        search.addEventListener("click", function () {
            alert("Search feature coming soon!");
        });
    }

});