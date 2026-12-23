// Module 1: Variables and Scope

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


// 1. Function Declaration (with parameters and return value)
function functionDeclaration() {
    function calculateTotal(price, quantity) {
        return price * quantity;
    }
    let result = calculateTotal(cPrice, cQuantity);
    console.log("Subtotal (Function Declaration):", result);
}

// 2. Function Expression (GST)
function functionExpression() {
    const calculateGST = function (amount) {
        return amount * 0.05;
    };
    let result = calculateGST(cPrice * cQuantity);
    console.log("GST 5% (Function Expression):", result);
}

// 3. Arrow Function (Discount)
function arrowFunction() {
    const calculateDiscount = (amount) => amount * 0.10;
    let result = calculateDiscount(cPrice * cQuantity);
    console.log("Discount 10% (Arrow Function):", result);
}

// 4. Anonymous Function (Callback)
function anonymousFunction() {
    setTimeout(function () {
        console.log("Anonymous Callback Executed");
    }, 1000);
}

// 5. Immediately Invoked Function Expression (IIFE)
function initializeApp() {
    (function () {
        console.log("Canteen Application Initialized");
    })();
}

// 6. Functions with/without parameters and return values
function addToCartItem(item, quantity) {
    console.log("Added:", item, "Quantity:", quantity);
}

function welcomeMessage() {
    console.log("Welcome to RGUKT Canteen");
}

addToCartItem("Biryani", 2);
welcomeMessage();


// Module 3: Events

// 1. Mouse Events
let mouseArea = document.getElementById("mouseArea");

mouseArea.addEventListener("click", function () {
    console.log("Mouse Clicked");
});

mouseArea.addEventListener("dblclick", function () {
    console.log("Double Clicked");
});

mouseArea.addEventListener("mouseover", function () {
    console.log("Mouse Over");
});

mouseArea.addEventListener("mouseout", function () {
    console.log("Mouse Out");
});

mouseArea.addEventListener("mousedown", function () {
    console.log("Mouse Down");
});

mouseArea.addEventListener("mouseup", function () {
    console.log("Mouse Up");
});

mouseArea.addEventListener("mousemove", function () {
    console.log("Mouse Moving");
});

function testMouseEvents() {
    console.log("Testing Mouse Events");
}

// 2. Keyboard Events
let keyboardInput = document.getElementById("keyboardInput");

keyboardInput.addEventListener("keydown", function (event) {
    console.log("Key Down:", event.key);
});

keyboardInput.addEventListener("keyup", function (event) {
    console.log("Key Up:", event.key);
});

function testKeyboardEvents() {
    console.log("Testing Keyboard Events");
}

// 3. Form Events
let form = document.getElementById("demoForm");
let customerInput = document.getElementById("customerInput");
let course = document.getElementById("course");

form.addEventListener("submit", function (event) {
    event.preventDefault();
    console.log("Form Submitted");
    console.log("Customer:", customerInput.value);
    console.log("Selected Course:", course.value);
});

customerInput.addEventListener("input", function () {
    console.log("Input Event:", customerInput.value);
});

customerInput.addEventListener("change", function () {
    console.log("Change Event:", customerInput.value);
});

customerInput.addEventListener("focus", function () {
    console.log("Focus Event");
});

customerInput.addEventListener("blur", function () {
    console.log("Blur Event");
});

course.addEventListener("change", function () {
    console.log("Course Changed:", course.value);
});

function testFormEvents() {
    console.log("Testing Form Events");
}

// 4. Window and Document Events
window.addEventListener("load", function () {
    console.log("Window Loaded");
});

document.addEventListener("DOMContentLoaded", function () {
    console.log("DOM Content Loaded");
});

window.addEventListener("resize", function () {
    console.log("Window Resized");
});

window.addEventListener("scroll", function () {
    console.log("Window Scrolled");
});



