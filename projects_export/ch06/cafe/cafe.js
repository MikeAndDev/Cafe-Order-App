"use strict";

const getElement = selector => document.querySelector(selector);

// Returns the product information based on the image alt text
const getSelectedProduct = product => {
    switch (product) {
        case "espresso":
            return { name: "Espresso", price: 1.95 };
        case "latte":
            return { name: "Latte", price: 2.95 };
        case "cappuccino":
            return { name: "Cappuccino", price: 3.95 };
        case "coffee":
            return { name: "Coffee", price: 1.50 };
        case "biscotti":
            return { name: "Biscotti", price: 1.95 };
        case "scone":
            return { name: "Scone", price: 2.95 };
        default:
            return null;
    }
};

document.addEventListener("DOMContentLoaded", () => {

    const images = document.querySelectorAll("#menu-list img");
    const order = getElement("#order");
    const total = getElement("#total");

    let orderTotal = 0;

    images.forEach(img => {

        // Save the original image
        const originalSrc = img.src;

        // Display description/price image
        img.addEventListener("mouseover", () => {
            img.src = img.id;
        });

        // Restore original image
        img.addEventListener("mouseout", () => {
            img.src = originalSrc;
        });

        // Add item to order
        img.addEventListener("click", (evt) => {
            evt.preventDefault();

            const product = getSelectedProduct(img.alt);

            const option = document.createElement("option");
            option.text = `${product.name} - $${product.price.toFixed(2)}`;
            order.add(option);

            orderTotal += product.price;
            total.textContent = `Total: $${orderTotal.toFixed(2)}`;
        });

    });

    // Place Order button
    getElement("#place_order").addEventListener("click", () => {
        window.location.href = "checkout.html";
    });

    // Clear Order button
    getElement("#clear_order").addEventListener("click", () => {

        order.options.length = 0;
        orderTotal = 0;
        total.textContent = "";

    });

});