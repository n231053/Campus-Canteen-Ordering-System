const CANTEEN_NAME = "RGUKT Campus Canteen";
let cartList = [];

document.getElementById("searchFood").addEventListener("input", function() {
    let query = this.value.toLowerCase();
    let cards = document.querySelectorAll(".food-card");

    for (let i = 0; i < cards.length; i++) {
        let match = cards[i].dataset.name.includes(query);
        cards[i].style.display = match ? "block" : "none";
    }
});

function addToCart(name, price) {
    let item = cartList.find(function(x) { return x.name === name; });
    if (item) {
        item.quantity += 1;
    } else {
        cartList.push({ name: name, price: price, quantity: 1 });
    }
    updateCart();
}

function changeQuantity(index, change) {
    cartList[index].quantity += change;
    if (cartList[index].quantity <= 0) cartList.splice(index, 1);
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
    if (cartList.length === 0) return alert("Your cart is empty! Please add items first.");

    let finalAmount = document.getElementById("finalAmount").innerText;
    if (!confirm("Confirm your order? Final Bill: ₹" + finalAmount)) return;

    let customer = prompt("Enter your name to complete the order:");
    if (!customer) return alert("Order cancelled: Customer name is required.");

    let token = Math.floor(Math.random() * 900) + 100;
    let receipt = document.getElementById("orderReceipt");
    receipt.style.display = "block";
    receipt.innerHTML = "<h4>Order Confirmed! Token #" + token + "</h4>" +
        "<p>Customer: <strong>" + customer + "</strong> | Total Paid: <strong>₹" + finalAmount + "</strong></p>" +
        "<p>Please collect your order at the RGUKT Canteen counter.</p>";

    alert("Thank you, " + customer + "! Your order (Token #" + token + ") of ₹" + finalAmount + " has been placed.");
    clearCart();
}

function showCanteenNotice() {
    alert("Notice: " + CANTEEN_NAME + " is open from 7:30 AM to 8:30 PM. Flat 10% Student Discount active!");
}

function checkComboPrice() {
    let sub = 190;
    alert("Chef's Special Combo (Chicken Biryani + Fresh Juice)\nSubtotal: ₹" + sub + "\nFinal Price (with 5% GST & 10% Student Discount): ₹" + (sub + sub * 0.05 - sub * 0.10));
}

let specialsModal = document.getElementById("specialsModal");
function openSpecials() { specialsModal.showModal(); }
function closeSpecials() { specialsModal.close(); }
specialsModal.addEventListener("click", function(e) {
    if (e.target === specialsModal) closeSpecials();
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
