const input = document.getElementById("input");
const one = document.getElementById("1");
const two = document.getElementById("2");
const three = document.getElementById("3");
const four = document.getElementById("4");
const five = document.getElementById("5");
const six = document.getElementById("6");
const seven = document.getElementById("7");
const eight = document.getElementById("8");
const nine = document.getElementById("9");
const zero = document.getElementById("0");

one.addEventListener("click", function() {
    clickDigit(1);
});
two.addEventListener("click", function() {
    clickDigit(2);
});
three.addEventListener("click", function() {
    clickDigit(3);
});
four.addEventListener("click", function() {
    clickDigit(4);
});
five.addEventListener("click", function() {
    clickDigit(5);
});
six.addEventListener("click", function() {
    clickDigit(6);
});
seven.addEventListener("click", function() {
    clickDigit(7);
});
eight.addEventListener("click", function() {
    clickDigit(8);
});
nine.addEventListener("click", function() {
    clickDigit(9);
});
zero.addEventListener("click", function() {
    clickDigit(0);
});

function operate(func, a, b) {
    return func(a, b);
}

function add(a, b){
    return a+b;
}

function subtract(a, b){
    return a-b;
}

function multiply(a, b){
    return a*b;
}

function divide(a, b){
    return a/b;
}

function clickDigit(digit) {
    console.log(digit);
    input.textContent = input.textContent.concat(String(digit));
}