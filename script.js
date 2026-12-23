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


