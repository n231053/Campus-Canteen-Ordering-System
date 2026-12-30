const CANTEEN_NAME = "SALAAR Campus Canteen";
let cartList = [];

document.getElementById("searchFood").addEventListener("input", function() {
    let query = this.value.toLowerCase();
    let cards = document.querySelectorAll(".food-card");

    for (let i = 0; i < cards.length; i++) {
        let name = cards[i].getAttribute("data-name");
        if (name.includes(query)) {
            cards[i].style.display = "block";
        } else {
            cards[i].style.display = "none";
        }
    }
});

function addToCart(name, price) {
    let found = false;
    for (let i = 0; i < cartList.length; i++) {
        if (cartList[i].name === name) {
            cartList[i].quantity += 1;
            found = true;
            break;
        }
    }

    if (!found) {
        cartList.push({ name: name, price: price, quantity: 1 });
    }
    updateCart();
}

function changeQuantity(index, change) {
    cartList[index].quantity += change;
    if (cartList[index].quantity <= 0) {
        cartList.splice(index, 1);
    }
    updateCart();
}

function removeItem(index) {
    cartList.splice(index, 1);
    updateCart();
}

function clearCart() {
    cartList = [];
    updateCart();
}

function updateCart() {
    let cartDiv = document.getElementById("cartItems");
    let subtotal = 0;
    let totalItems = 0;

    if (cartList.length === 0) {
        cartDiv.innerHTML = "<p class='empty-msg'>Your cart is empty. Add items from the menu above.</p>";
    } else {
        let html = "";
        for (let i = 0; i < cartList.length; i++) {
            let item = cartList[i];
            let itemTotal = item.price * item.quantity;
            subtotal += itemTotal;
            totalItems += item.quantity;

            html += "<div class='cart-row'>" +
                "<span><strong>" + item.name + "</strong> (₹" + item.price + " × " + item.quantity + ") = ₹" + itemTotal + "</span>" +
                "<div>" +
                "<button class='qty-btn' onclick='changeQuantity(" + i + ", -1)'>-</button>" +
                "<button class='qty-btn' onclick='changeQuantity(" + i + ", 1)'>+</button>" +
                "<button class='remove-btn' onclick='removeItem(" + i + ")'>Remove</button>" +
                "</div></div>";
        }
        cartDiv.innerHTML = html;
    }

    let gst = subtotal * 0.05;
    let discount = subtotal * 0.10;
    document.getElementById("subtotalAmount").innerText = subtotal;
    document.getElementById("gstAmount").innerText = gst;
    document.getElementById("discountAmount").innerText = discount;
    document.getElementById("finalAmount").innerText = subtotal + gst - discount;
    document.getElementById("navCartCount").innerText = totalItems;
}

document.getElementById("cartButton").addEventListener("click", function() {
    addToCart("Chicken Biryani", 150);
    addToCart("Fresh Juice", 40);
});

function placeOrder() {
    if (cartList.length === 0) {
        alert("Your cart is empty! Please add items first.");
        return;
    }

    let finalAmount = document.getElementById("finalAmount").innerText;
    let ok = confirm("Confirm your order? Final Bill: ₹" + finalAmount);
    if (!ok) {
        return;
    }

    let customer = prompt("Enter your name to complete the order:");
    if (!customer) {
        alert("Order cancelled: Customer name is required.");
        return;
    }

    let token = Math.floor(Math.random() * 900) + 100;
    let receipt = document.getElementById("orderReceipt");
    receipt.style.display = "block";
    receipt.innerHTML = "<h4>Order Confirmed! Token #" + token + "</h4>" +
        "<p>Customer: <strong>" + customer + "</strong> | Total Paid: <strong>₹" + finalAmount + "</strong></p>" +
        "<p>Please collect your order at the SALAAR Canteen counter.</p>";

    alert("Thank you, " + customer + "! Your order (Token #" + token + ") of ₹" + finalAmount + " has been placed.");
    clearCart();
}

function showCanteenNotice() {
    alert("Notice: " + CANTEEN_NAME + " is open from 7:30 AM to 8:30 PM. Flat 10% Student Discount active!");
}

function checkComboPrice() {
    let sub = 190;
    let total = sub + sub * 0.05 - sub * 0.10;
    alert("Chef's Special Combo (Chicken Biryani + Fresh Juice)\nSubtotal: ₹" + sub + "\nFinal Price (with 5% GST & 10% Student Discount): ₹" + total);
}

let specialsModal = document.getElementById("specialsModal");

function openSpecials() {
    specialsModal.showModal();
}

function closeSpecials() {
    specialsModal.close();
}

specialsModal.addEventListener("click", function(e) {
    if (e.target === specialsModal) {
        closeSpecials();
    }
});

let heroMsg = "Fresh, hygienic, and affordable meals for students & staff. Open daily: 7:30 AM – 8:30 PM.";
let charIndex = 0;

function typeWriter() {
    if (charIndex < heroMsg.length) {
        document.getElementById("heroText").textContent += heroMsg.charAt(charIndex);
        charIndex++;
        setTimeout(typeWriter, 40);
    }
}
typeWriter();

if (typeof particlesJS !== "undefined") {
    particlesJS("particles-js", {
        particles: {
            number: { value: 70 },
            color: { value: "#f97316" },
            shape: { type: "circle" },
            opacity: { value: 0.7, random: true },
            size: { value: 3.5, random: true },
            line_linked: { enable: false },
            move: { enable: true, speed: 2.5, direction: "bottom", out_mode: "out" }
        }
    });
}
