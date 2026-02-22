var errorFlag = false;
var button1 = document.getElementById("1");
var button2 = document.getElementById("2");
var button3 = document.getElementById("3");
var button4 = document.getElementById("4"); 
var button5 = document.getElementById("5");
var button6 = document.getElementById("6");
var button7 = document.getElementById("7");
var button8 = document.getElementById("8");
var button9 = document.getElementById("9");
var button0 = document.getElementById("0");
var buttonAdd = document.getElementById("add");
var buttonSubtract = document.getElementById("subtract");
var buttonMultiply = document.getElementById("multiply");
var buttonDivide = document.getElementById("divide");
var buttonEquals = document.getElementById("equals");
var buttonClear = document.getElementById("clear");
var input="";
var temp="";
var numbers = [];
var operators = [];
const operations = ['+', '-', '*', '/'];

button1.addEventListener("click", function() { handleInput("1"); });
button2.addEventListener("click", function() { handleInput("2"); });
button3.addEventListener("click", function() { handleInput("3"); });
button4.addEventListener("click", function() { handleInput("4"); });
button5.addEventListener("click", function() { handleInput("5"); });
button6.addEventListener("click", function() { handleInput("6"); });
button7.addEventListener("click", function() { handleInput("7"); });
button8.addEventListener("click", function() { handleInput("8"); });
button9.addEventListener("click", function() { handleInput("9"); });
button0.addEventListener("click", function() { handleInput("0"); });
buttonAdd.addEventListener("click", function() { handleInput("+"); });
buttonSubtract.addEventListener("click", function() { handleInput("-"); });
buttonMultiply.addEventListener("click", function() { handleInput("*"); });
buttonDivide.addEventListener("click", function() { handleInput("/"); });
buttonEquals.addEventListener("click", function() {
    if (errorFlag) {
        handleError("Invalid input");
        return;
    }
    const { numbers, operators } = separate(input);
    const result = calculate(numbers, operators);
    if (result !== null) {
        updateDisplay(result);
    }});
buttonClear.addEventListener("click", function() {
    input = "";
    temp = "";
    numbers = [];
    operators = [];
    errorFlag = false;
    clear();
});

function handleInput(value) {
    if (errorFlag && value !== 'C') {
        return; 
    }
    if (value === 'C') {
        clear(); 
    } 
    else if (value === '=') {
        const { numbers, operators } = separate(input); 
        const result = calculate(numbers, operators);
        if (result !== null) {
            input="";  
            updateDisplay(result); 
    } }
    else {
        input += value; // append what?
        updateDisplay(input); // show what while typing?
    }
}
function separate(input) {
    numbers=[];
    operators=[];
    temp = "";
    for (const character of input) {
        if (operations.includes(character)) {
            if (character === '-' && (temp === "" || operations.includes(temp.slice(-1)))) {
                temp += character; 
                continue;}
            else if (temp !== "") {
                numbers.push(parseFloat(temp));
                temp = "";
            }
            operators.push(character);
}
        else if(!operations.includes(character)) {
            temp += character;}  
}
        numbers.push(parseFloat(temp));
        return { numbers, operators };
}
    
function calculate(numbers, operators) {
    for (var i = 0; i < operators.length; i++) {
        if (operators[i] === '*' || operators[i] === '/') {
            var result = applyOperator(numbers[i], numbers[i + 1], operators[i]);
            if (result === null) {
                return null; }
            numbers.splice(i, 2, result);
            operators.splice(i, 1);
            i--; 
        }}
    for (var i = 0; i < operators.length; i++) {
        if (operators[i] === '+' || operators[i] === '-') {
            var result = applyOperator(numbers[i], numbers[i + 1], operators[i]);
            if (result === null) {
                return null; 
            }
            numbers.splice(i, 2, result);
            operators.splice(i, 1);
            i--; 
        }}
    
    return numbers[0]; 
}

function applyOperator(num1, num2, operator) {
    num1 = parseFloat(num1);
    num2 = parseFloat(num2);
    switch (operator) {
        case '+':
            return num1 + num2;
        case '-':
            return num1 - num2;
        case '*':
            return num1 * num2;
        case '/':
            if (num2 === 0) {
                handleError("Division by zero");
                return null;
            }
            else {
                return num1 / num2;
            }
}}
function updateDisplay(text) {
    document.getElementById("output").innerText = text;
}

function handleError(message) {
    errorFlag = true;
    updateDisplay("Error: " + message);
}

function clear() {
    input = "";
    errorFlag = false;
    updateDisplay("");
}