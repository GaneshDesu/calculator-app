const display = document.getElementById("display");
const expression = document.getElementById("expression");
const buttons = document.querySelectorAll("button");

let currentvalue = "0";
let previousvalue = null;
let justcalculated = false;
let currentoperator = null;
let expressionvalue = "";

function updatedisplay() {
    display.textContent = formatNumber(currentvalue);
    expression.textContent = expressionvalue;
}

function formatNumber(num) {
    if (num === "Error") return "Error";
    return Number(num).toLocaleString("en-US");
}

function inputdigit(digit) {
    if ( justcalculated) {
        currentvalue = digit;
        previousvalue = null;
        currentoperator = null;
        expressionvalue = digit;
        justcalculated = false;
    }
    else if (!currentoperator) {
        if (currentvalue === "0") currentvalue = digit;
        else currentvalue += digit;

        expressionvalue = currentvalue;
    }
    else {
        if (currentvalue === "0") currentvalue = digit;
        else currentvalue += digit;

        expressionvalue = formatNumber(previousvalue) + " " + operatorSymbol(currentoperator) + " " + currentvalue;
    }
    updatedisplay();
}

function inputdot() {
    if(justcalculated) {
        currentvalue = "0."
        justcalculated = false;
    }
    else if (!currentvalue.includes(".")) {
        currentvalue+= ".";
    }
    updatedisplay();
}

function operatorSymbol(op) {
    switch(op) {
        case "add": return "+";
        case "minus": return "-";
        case "multiply": return "x";
        case "divide": return "/"
    }
}

function chooseoperator(operator) {
    if(currentoperator && !justcalculated) {
        compute();
    }

    previousvalue = currentvalue;
    currentoperator = operator;
    justcalculated = false;

    expressionvalue = formatNumber(previousvalue) + " " + operatorSymbol(operator);

    currentvalue = "0";
    
    updatedisplay();
}

function compute() {
    if (!currentoperator || previousvalue === null) {
        return;
    }
    const a = parseFloat(previousvalue);
    const b = parseFloat(currentvalue);
    let result = 0;

    switch (currentoperator) {
        case "add": result = a + b; break;
        case "minus": result = a - b; break;
        case "multiply": result = a * b; break;
        case "divide":
            if (b === 0) {
                currentvalue = "Error";
                previousvalue = null;
                currentoperator = null;
                justcalculated = true;
                updatedisplay();
                return;
            }
            result = a / b;
            break;
    }

    expressionvalue = formatNumber(previousvalue) + " " + operatorSymbol(currentoperator) + " " + currentvalue;
    currentvalue = result.toString();
    previousvalue = null;
    currentoperator = null;
    justcalculated = true;
    updatedisplay();
}

function clearall() {
    currentvalue = "0";
    previousvalue = null;
    justcalculated = false;
    currentoperator = null;
    expressionvalue = "";
    updatedisplay();
}

function backspace() {
    if (currentvalue.length > 1) {
        currentvalue = currentvalue.slice(0, -1);
    }
    else {
        currentvalue = "0";
    }
    updatedisplay();
}

function togglesign() {
    if (currentvalue === "0") return;
    else if (currentvalue.startsWith("-")) currentvalue = currentvalue.slice(1);
    else currentvalue = "-" + currentvalue;

    updatedisplay();
}

function percent() {
    currentvalue = (parseFloat(currentvalue) / 100).toString();
    updatedisplay();
}

buttons.forEach (button => {
    button.addEventListener("click", () => {
        if (button.dataset.digit !== undefined) {
            inputdigit(button.dataset.digit);
        }
        else if (button.dataset.action === "dot") {
            inputdot();
        }
        else if (button.dataset.action === "clear") {
            clearall();
        }
        else if (button.dataset.action === "back-space") {
            backspace();
        }
        else if (button.dataset.action === "percent") {
            percent();
        }
        else if (button.dataset.action === "toggle-sign") {
            togglesign();
        }
        else if (button.dataset.action === "equals") {
            compute();
        }
        else if (button.dataset.operator !== undefined) {
            chooseoperator(button.dataset.operator);
        }
    });
});

document.addEventListener("keydown", handlekey);

function handlekey(event) {
    const key = event.key;

    if(!isNaN(key)) {
        inputdigit(key);
    }

    else if(key === ".") {
        inputdot();
    }

    else if(key === "+") {
        chooseoperator("add");
    }

    else if(key === "-") {
        chooseoperator("minus");
    }

    else if(key === "*") {
        chooseoperator("multiply");
    }

    else if(key === "/") {
        chooseoperator("divide");
    }

    else if(key === "Enter" || key === "=") {
        compute();
    }

    else if(key === "Backspace") {
        backspace();
    }

    else if(key === "Escape") {
        clearall();
    }
}