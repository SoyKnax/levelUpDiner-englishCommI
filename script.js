
/* =========================================
   LEVEL UP - COMPLETE JAVASCRIPT
========================================= */


/* =========================================
   MENU DATABASE
========================================= */

const menuItems = {

    combos: [

        {
            image: "combo1.png",
            name: "Classic Pixel Burger",
            description: "A juicy beef patty with fresh lettuce, tomato, cheese, and crispy fries."
        },

        {
            image: "combo3.png",
            name: "Double Trouble",
            description: "Two delicious beef patties, melted cheese, and golden French fries."
        },

        {
            image: "combo2.png",
            name: "Bacon Blast",
            description: "A classic burger topped with crispy bacon, cheese, and fresh vegetables."
        },

        {
            image: "combo4.png",
            name: "Mushroom Master",
            description: "A savory beef burger topped with mushrooms and melted cheese."
        },

        {
            image: "combo5.png",
            name: "Cheese Overload",
            description: "A delicious combination of beef, melted cheese, and crispy fries."
        },

        {
            image: "combo6.png",
            name: "BBQ Champion",
            description: "A juicy burger with smoky barbecue sauce and delicious toppings."
        },

        {
            image: "combo7.png",
            name: "American Classic",
            description: "A traditional American cheeseburger with lettuce, tomato, and onion."
        },

        {
            image: "combo8.png",
            name: "Chicken Power",
            description: "A crispy chicken burger served with fresh toppings and fries."
        },

        {
            image: "combo9.png",
            name: "Ultimate Gamer",
            description: "A loaded burger with delicious toppings, melted cheese, and fries."
        },

        {
            image: "combo10.png",
            name: "Avocado Level",
            description: "A flavorful burger with fresh avocado, lettuce, and cheese."
        },

        {
            image: "combo11.png",
            name: "Triple Stack",
            description: "A stacked burger with multiple layers of beef and melted cheese."
        },

        {
            image: "combo12.png",
            name: "Final Boss Burger",
            description: "A massive burger loaded with delicious toppings for hungry players."
        }

    ],

    sides: [

        {
            image: "side2.png",
            name: "Power-Up Fries",
            description: "Golden and crispy French fries, freshly prepared."
        },

        {
            image: "side5.png",
            name: "Golden Onion Rings",
            description: "Crunchy onion rings with a delicious golden coating."
        },

        {
            image: "side4.png",
            name: "Mozzarella Sticks",
            description: "Crispy mozzarella sticks served with dipping sauce."
        },

        {
            image: "side3.png",
            name: "Loaded Cheese Fries",
            description: "Crispy French fries covered with melted cheese and delicious toppings."
        }

    ],

    drinks: [

        {
            image: "drink4.png",
            name: "Chocolate Overload",
            description: "A rich chocolate milkshake topped with whipped cream."
        },

        {
            image: "drink6.png",
            name: "Strawberry Dream",
            description: "A refreshing strawberry milkshake with a sweet and creamy flavor."
        },

        {
            image: "drink5.png",
            name: "Cookies and Cream",
            description: "A delicious vanilla milkshake blended with chocolate cookies."
        },

        {
            image: "drink3.png",
            name: "Vanilla Classic",
            description: "A smooth vanilla milkshake topped with whipped cream."
        },

        {
            image: "drink2.png",
            name: "Blue Raspberry",
            description: "A colorful and refreshing milkshake with a sweet flavor."
        },

        {
            image: "drink1.png",
            name: "Berry Blast",
            description: "A fruity milkshake with a delicious berry-inspired flavor."
        }

    ],

    desserts: [

        {
            image: "dessert2.png",
            name: "Classic Cheesecake",
            description: "A smooth and creamy cheesecake with a delicious fruit topping."
        },

        {
            image: "dessert1.png",
            name: "Chocolate Brownie",
            description: "A rich chocolate brownie with a soft and fudgy center."
        },

        {
            image: "dessert3.png",
            name: "Chocolate Cake",
            description: "A delicious chocolate cake with layers of rich chocolate frosting."
        },

        {
            image: "dessert4.png",
            name: "Chocolate Chip Cookie",
            description: "A freshly baked cookie filled with delicious chocolate chips."
        },

        {
            image: "dessert6.png",
            name: "Ice Cream Sundae",
            description: "Creamy ice cream topped with chocolate sauce and whipped cream."
        },

        {
            image: "dessert5.png",
            name: "Rainbow Donut",
            description: "A soft donut covered with colorful frosting and sprinkles."
        }

    ]

};


/* =========================================
   MENU DISPLAY
========================================= */

const menuGrid = document.getElementById("menuGrid");

const tabButtons = document.querySelectorAll(".tab-btn");


function displayMenu(category) {

    // Remove previous products

    menuGrid.innerHTML = "";

    // Get products from selected category

    const selectedItems = menuItems[category];

    // Create a card for every product

    selectedItems.forEach(function(item, index) {

        const card = document.createElement("article");

        card.classList.add("menu-card");

        card.innerHTML = `

            <div class="menu-image">

                <img
                    src="images/${item.image}"
                    alt="${item.name}"
                    loading="lazy"
                >

            </div>

            <div class="menu-info">

                <span class="menu-label">
                    LEVEL UP SPECIAL
                </span>

                <h3>${item.name}</h3>

                <p>${item.description}</p>

                <button
                    type="button"
                    class="add-btn"
                    data-category="${category}"
                    data-index="${index}"
                >
                    ADD TO ORDER
                </button>

            </div>

        `;

        menuGrid.appendChild(card);

    });

}


// Category navigation

tabButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        tabButtons.forEach(function(tab) {

            tab.classList.remove("active");

        });

        button.classList.add("active");

        displayMenu(button.dataset.category);

    });

});


/* =========================================
   SHOPPING CART
========================================= */

// Store selected products

let cart = [];

const cartItems = document.getElementById("cartItems");

const cartCount = document.getElementById("cartCount");


// Add products to cart

function addToCart(item) {

    // Check if product already exists

    const existingItem = cart.find(function(cartItem) {

        return cartItem.name === item.name;

    });

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({

            name: item.name,

            quantity: 1

        });

    }

    renderCart();

}


// Select menu products

menuGrid.addEventListener("click", function(event) {

    const button = event.target.closest(".add-btn");

    if (!button) return;

    const category = button.dataset.category;

    const index = Number(button.dataset.index);

    const selectedItem = menuItems[category][index];

    if (!selectedItem) return;

    addToCart(selectedItem);

    // Visual feedback

    button.textContent = "ADDED TO ORDER!";

    button.classList.add("selected");

    setTimeout(function() {

        button.textContent = "ADD TO ORDER";

        button.classList.remove("selected");

    }, 1200);

});


// Display shopping cart

function renderCart() {

    cartItems.innerHTML = "";

    // Calculate total quantity

    let totalItems = 0;

    cart.forEach(function(item) {

        totalItems += item.quantity;

    });

    cartCount.textContent = totalItems;


    // Display empty cart

    if (cart.length === 0) {

        cartItems.innerHTML = `

            <p class="empty-cart">

                Your cart is empty. Add something delicious!

            </p>

        `;

        return;

    }


    // Display selected products

    cart.forEach(function(item, index) {

        const cartItem = document.createElement("div");

        cartItem.classList.add("cart-item");

        cartItem.innerHTML = `

            <div>

                <p class="cart-item-name">
                    ${item.name}
                </p>

            </div>

            <div class="cart-controls">

                <button
                    type="button"
                    class="quantity-btn decrease"
                >
                    -
                </button>

                <span class="quantity">
                    ${item.quantity}
                </span>

                <button
                    type="button"
                    class="quantity-btn increase"
                >
                    +
                </button>

                <button
                    type="button"
                    class="remove-btn"
                >
                    REMOVE
                </button>

            </div>

        `;


        // Decrease quantity

        cartItem.querySelector(".decrease")
            .addEventListener("click", function() {

                changeQuantity(index, -1);

            });


        // Increase quantity

        cartItem.querySelector(".increase")
            .addEventListener("click", function() {

                changeQuantity(index, 1);

            });


        // Remove product

        cartItem.querySelector(".remove-btn")
            .addEventListener("click", function() {

                cart.splice(index, 1);

                renderCart();

            });


        cartItems.appendChild(cartItem);

    });

}


// Change quantity

function changeQuantity(index, amount) {

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {

        cart.splice(index, 1);

    }

    renderCart();

}


// CLEAR CART BUTTON

const clearCartButton = document.getElementById("clearCart");

clearCartButton.addEventListener("click", function() {

    cart = [];

    renderCart();

});


/* =========================================
   DELIVERY AND PICKUP
========================================= */

const orderType = document.getElementById("orderType");

const addressGroup = document.getElementById("addressGroup");

const deliveryAddress = document.getElementById("deliveryAddress");


function updateOrderType() {

    if (orderType.value === "delivery") {

        // Show delivery address

        addressGroup.classList.remove("hidden");

        deliveryAddress.required = true;

    } else {

        // Hide delivery address

        addressGroup.classList.add("hidden");

        deliveryAddress.required = false;

        deliveryAddress.value = "";

    }

}


// Listen for order type changes

orderType.addEventListener("change", updateOrderType);

// Initialize address visibility

updateOrderType();


/* =========================================
   ORDER REQUEST
========================================= */

const orderForm = document.getElementById("orderForm");

const orderMessage = document.getElementById("orderMessage");


orderForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Check whether cart is empty

    if (cart.length === 0) {

        orderMessage.textContent =
            "Your cart is empty! Please add products first.";

        return;

    }

    const customerName =
        document.getElementById("customerName").value;

    const selectedOrderType = orderType.value;

    // Display demonstration confirmation

    orderMessage.textContent =
        "Thank you, " + customerName +
        "! Your " + selectedOrderType +
        " order request has been prepared successfully.";

});


/* =========================================
   TABLE RESERVATIONS
========================================= */

const reservationForm =
    document.getElementById("reservationForm");

const reservationMessage =
    document.getElementById("reservationMessage");

const reservationDate =
    document.getElementById("reservationDate");


// Get today's date

const today = new Date();

const localToday = new Date(

    today.getTime() - today.getTimezoneOffset() * 60000

).toISOString().split("T")[0];


// Prevent past dates

reservationDate.min = localToday;


// Handle reservation submission

reservationForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name =
        document.getElementById("reservationName").value;

    const date =
        reservationDate.value;

    const time =
        document.getElementById("reservationTime").value;

    const guests =
        document.getElementById("guestCount").value;


    reservationMessage.textContent =
        "Thank you, " + name +
        "! Your reservation request for " +
        guests + " guest(s) on " +
        date + " at " + time +
        " has been prepared successfully.";

});


/* =========================================
   MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");


// Open and close navigation

menuToggle.addEventListener("click", function() {

    navLinks.classList.toggle("show");

});


// Close navigation after selecting a section

const navigationLinks =
    document.querySelectorAll("#navLinks a");

navigationLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("show");

    });

});


/* =========================================
   INITIALIZE WEBSITE
========================================= */

// Display burger combos when website loads

displayMenu("combos");

// Initialize empty shopping cart

renderCart();

