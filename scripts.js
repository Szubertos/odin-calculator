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
const equal = document.getElementById("equal");
const dot = document.getElementById("dot");
const addBtn = document.getElementById("add");
const subtractBtn = document.getElementById("subtract");
const multiplyBtn = document.getElementById("multiply");
const divideBtn = document.getElementById("divide");
const clearBtn = document.getElementById("clear");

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
equal.addEventListener("click", function() {
    console.log("equal");
    let str = input.textContent;
    let symbol = '';
    for (let i=0; i<str.length; i++) {
        if (str[i] == '+' || str[i] == '-' || str[i] == '*' || str[i] == '/' ) {
            symbol = str[i];
            console.log(symbol);
        }
    }
    let strSplit = str.split(/[x^/*+-]/);
    console.log(str);
    console.log(strSplit);

    if(strSplit.length>2) {
        input.textContent = '';
        return;
    }
    let a = strSplit[0];
    let b = strSplit[1];
    switch (symbol) {
        case '+':
            operate(add, a, b);
            break;
        case '-':
            operate(subtract, a, b);
            break;
        case '*':
            operate(multiply, a, b);
            break;
        case '/':
            operate(divide, a, b);
            break;
    }

});
dot.addEventListener("click", function() {
    let str = input.textContent;
    let go = true;
    for (let i=0; i<str.length; i++) {
        if (str[i] == '.') {
            go = false;
        }
    }
    if (go) {
        clickDigit('.');
    } else {
        return;
    }  
});
addBtn.addEventListener("click", function() {
    let str = input.textContent;
    let go = true;
    for (let i=0; i<str.length; i++) {
        if (str[i] == '+' || str[i] == '-' || str[i] == '*' || str[i] == '/' ) {
            console.log("false");
            go = false;
        }
    }
    if (go){
        clickDigit('+');
    } else {
        document.getElementById("equal").click();
    }
    
});
subtractBtn.addEventListener("click", function() {
    let str = input.textContent;
    let go = true;
    for (let i=0; i<str.length; i++) {
        if (str[i] == '+' || str[i] == '-' || str[i] == '*' || str[i] == '/' ) {
            console.log("false");
            go = false;
        }
    }
    if (go){
        clickDigit('-');
    } else {
        document.getElementById("equal").click();
    }
});
multiplyBtn.addEventListener("click", function() {
    let str = input.textContent;
    let go = true;
    for (let i=0; i<str.length; i++) {
        if (str[i] == '+' || str[i] == '-' || str[i] == '*' || str[i] == '/' ) {
            console.log("false");
            go = false;
        }
    }
    if (go){
        clickDigit('*');
    } else {
        document.getElementById("equal").click();
    }
});
divideBtn.addEventListener("click", function() {
    let str = input.textContent;
    let go = true;
    for (let i=0; i<str.length; i++) {
        if (str[i] == '+' || str[i] == '-' || str[i] == '*' || str[i] == '/' ) {
            console.log("false");
            go = false;
        }
    }
    if (go){
        clickDigit('/');
    } else {
        document.getElementById("equal").click();
    }
});
clearBtn.addEventListener("click", function() {
    input.textContent = '';
});


function operate(func, a, b) {
    input.textContent = func(a, b);
}

function add(a, b){
    return Number(a)+Number(b);
}

function subtract(a, b){
    return Number(a)-Number(b);
}

function multiply(a, b){
    return Number(a)*Number(b);
}

function divide(a, b){
    return Number(a)/Number(b);
}

function clickDigit(digit) {
    console.log(digit);
    input.textContent = input.textContent.concat(String(digit));
}