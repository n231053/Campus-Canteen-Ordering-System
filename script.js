// Module - 1

var cName = "RGUKT Canteen";
var cFitem = "Egg Puff";
var cPrice = 200;
var cQuantity = 10;

let a = 10;
const b = 20;
var c = 30;

function displayCanteen() {
    console.log("Canteen Name:", cName);
}

function calculateBill() {
    let total = cPrice * cQuantity;
    console.log("Total Bill:", total);
}

function cart() {
    let total = cPrice * cQuantity;

    function displayTotal() {
        console.log("Cart Total:", total);
    }

    displayTotal();
}

function exploreScope() {
    var x = "Function scope var";
    if (true) {
        let y = "Block scope let";
        const z = "Block scope const";
        console.log(y);
        console.log(z);
    }
    console.log("Global scope:", cName);
    console.log(x);
}

console.log("Print a:", a);
console.log("Print b:", b);
console.log("Print c:", c);
displayCanteen();
calculateBill();
cart();


// Module - 2

function functionDeclaration() {
    function calculateTotal(price, quantity) {
        return price * quantity;
    }
    let result = calculateTotal(cPrice, cQuantity);
    console.log("Subtotal:", result);
}

function functionExpression() {
    const calculateGST = function(amount) {
        return amount * 0.05;
    };
    let result = calculateGST(cPrice * cQuantity);
    console.log("GST 5%:", result);
}

function arrowFunction() {
    const calculateDiscount = (amount) => amount * 0.10;
    let result = calculateDiscount(cPrice * cQuantity);
    console.log("Discount 10%:", result);
}

function anonymousFunction() {
    setTimeout(function() {
        console.log("Anonymous Callback Executed");
    }, 1000);
}

function initializeApp() {
    (function() {
        console.log("Canteen Application Initialized");
    })();
}

function addToCartItem(item, quantity) {
    console.log("Added:", item, "Quantity:", quantity);
}

function welcomeMessage() {
    console.log("Welcome to RGUKT Canteen");
}

addToCartItem("Biryani", 2);
welcomeMessage();


// Module - 3

let mouseArea = document.getElementById("mouseArea");

mouseArea.addEventListener("click", function() {
    console.log("Mouse Clicked");
});

mouseArea.addEventListener("dblclick", function() {
    console.log("Double Clicked");
});

mouseArea.addEventListener("mouseover", function() {
    console.log("Mouse Over");
});

mouseArea.addEventListener("mouseout", function() {
    console.log("Mouse Out");
});

mouseArea.addEventListener("mousedown", function() {
    console.log("Mouse Down");
});

mouseArea.addEventListener("mouseup", function() {
    console.log("Mouse Up");
});

mouseArea.addEventListener("mousemove", function() {
    console.log("Mouse Moving");
});

function testMouseEvents() {
    console.log("Testing Mouse Events");
}

let keyboardInput = document.getElementById("keyboardInput");

keyboardInput.addEventListener("keydown", function(event) {
    console.log("Key Down:", event.key);
});

keyboardInput.addEventListener("keyup", function(event) {
    console.log("Key Up:", event.key);
});

function testKeyboardEvents() {
    console.log("Testing Keyboard Events");
}

let form = document.getElementById("demoForm");
let customerInput = document.getElementById("customerInput");
let course = document.getElementById("course");

form.addEventListener("submit", function(event) {
    event.preventDefault();
    console.log("Form Submitted");
    console.log("Customer:", customerInput.value);
    console.log("Selected Course:", course.value);
});

customerInput.addEventListener("input", function() {
    console.log("Input Event:", customerInput.value);
});

customerInput.addEventListener("change", function() {
    console.log("Change Event:", customerInput.value);
});

customerInput.addEventListener("focus", function() {
    console.log("Focus Event");
});

customerInput.addEventListener("blur", function() {
    console.log("Blur Event");
});

course.addEventListener("change", function() {
    console.log("Course Changed:", course.value);
});

function testFormEvents() {
    console.log("Testing Form Events");
}

window.addEventListener("load", function() {
    console.log("Window Loaded");
});

document.addEventListener("DOMContentLoaded", function() {
    console.log("DOM Content Loaded");
});

window.addEventListener("resize", function() {
    console.log("Window Resized");
});

window.addEventListener("scroll", function() {
    console.log("Window Scrolled");
});


// Module - 4

function inlineEvent() {
    console.log("Inline event triggered");
}

let cartButton = document.getElementById("cartButton");

function autoAddHandler() {
    console.log("Auto Add to Cart triggered");
    let firstAddBtn = document.querySelector(".food-card button");
    firstAddBtn.click();
}

cartButton.addEventListener("click", autoAddHandler);

function removeCartListener() {
    cartButton.removeEventListener("click", autoAddHandler);
    console.log("Cart event listener removed");
}

document.addEventListener("orderPlaced", function(event) {
    console.log("Custom Event (orderPlaced):", event.detail);
});

function generateCustomEvent() {
    let customEvent = new CustomEvent("orderPlaced", {
        detail: { orderId: 101, item: cFitem, price: cPrice, status: "Success" }
    });
    document.dispatchEvent(customEvent);
}

let mouseTitle = document.querySelector("#mouseArea h3");
mouseTitle.onclick = function() {
    console.log("DOM onclick property triggered on heading");
};


// Module - 5

function showAlert() {
    alert("Welcome to " + cName + "!");
}

function confirmOrder() {
    let ans = confirm("Do you want to confirm your order for " + cFitem + "?");
    if (ans) {
        console.log("Order Confirmed");
    } else {
        console.log("Order Cancelled");
    }
}

function enterCustomerName() {
    let name = prompt("Enter your name:");
    let result = document.getElementById("customerResult");
    if (name) {
        result.textContent = "Welcome, " + name;
        console.log("Customer Name:", name);
    } else {
        result.textContent = "No name entered";
    }
}


// Food Menu & Shopping Cart

let cartList = [];

function calculateSubtotal(price, quantity) {
    return price * quantity;
}

const calcGST = function(amount) {
    return amount * 0.05;
};

const calcDiscount = (amount) => amount * 0.10;

let searchFood = document.getElementById("searchFood");
searchFood.addEventListener("input", function() {
    let query = searchFood.value.toLowerCase();
    let cards = document.querySelectorAll(".food-card");

    for (let i = 0; i < cards.length; i++) {
        let foodName = cards[i].getAttribute("data-name");
        if (foodName.includes(query)) {
            cards[i].style.display = "inline-block";
        } else {
            cards[i].style.display = "none";
        }
    }
});

document.addEventListener("cartUpdated", function(event) {
    console.log("Cart Updated! Total items:", event.detail.totalItems);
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

function updateCart() {
    let cartDiv = document.getElementById("cartItems");
    let subtotal = 0;
    let totalItems = 0;

    if (cartList.length === 0) {
        cartDiv.innerHTML = "<p>Your cart is empty.</p>";
    } else {
        let html = "";
        for (let i = 0; i < cartList.length; i++) {
            let item = cartList[i];
            let itemTotal = calculateSubtotal(item.price, item.quantity);
            subtotal += itemTotal;
            totalItems += item.quantity;

            html += "<div class='cart-row'>" +
                "<span><strong>" + item.name + "</strong> (₹" + item.price + " × " + item.quantity + ") = ₹" + itemTotal + "</span>" +
                "<div>" +
                "<button class='qty-btn' onclick='changeQuantity(" + i + ", -1)'>-</button>" +
                "<button class='qty-btn' onclick='changeQuantity(" + i + ", 1)'>+</button>" +
                "<button class='remove-btn' onclick='removeItem(" + i + ")'>Remove</button>" +
                "</div>" +
                "</div>";
        }
        cartDiv.innerHTML = html;
    }

    let gst = calcGST(subtotal);
    let discount = calcDiscount(subtotal);
    let finalBill = subtotal + gst - discount;

    document.getElementById("subtotalAmount").innerText = subtotal;
    document.getElementById("gstAmount").innerText = gst;
    document.getElementById("discountAmount").innerText = discount;
    document.getElementById("finalAmount").innerText = finalBill;

    document.dispatchEvent(new CustomEvent("cartUpdated", {
        detail: { totalItems: totalItems }
    }));
}

function placeOrder() {
    if (cartList.length === 0) {
        alert("Your cart is empty! Please add items first.");
        return;
    }

    let finalAmount = document.getElementById("finalAmount").innerText;
    let ok = confirm("Confirm your order? Final Bill: ₹" + finalAmount);

    if (ok) {
        let customer = prompt("Enter your name to complete the order:");
        if (customer) {
            alert("Thank you, " + customer + "! Your order of ₹" + finalAmount + " has been placed.");
            console.log("Order placed by:", customer, "Amount:", finalAmount);
            cartList = [];
            updateCart();
        } else {
            alert("Order cancelled: Customer name is required.");
        }
    } else {
        console.log("Order cancelled");
    }
}
