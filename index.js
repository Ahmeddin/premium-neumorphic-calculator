const display = document.getElementById("display");
const historyDiv = document.getElementById("history");

function appendToDisplay(input) {
    // Prevent multiple decimals in one number
    if (input === '.' && display.value.includes('.')) return;
    
    // Clear error before typing
    if (display.value === "Error") display.value = "";
    
    display.value += input;
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function clearAll() {
    display.value = "";
    historyDiv.innerText = "";
}

function calculate() {
    if (!display.value) return;

    try {
        const expression = display.value;
        // Use a safer evaluation pattern or keep eval but wrap in try/catch properly
        const result = eval(expression);
        
        historyDiv.innerText = expression + " =";
        display.value = Number.isInteger(result) ? result : result.toFixed(4).replace(/\.?0+$/, "");
    }
    catch (e) {
        display.value = "Error";
        setTimeout(clearAll, 1500);
    }
}

// Support for keyboard input
document.addEventListener('keydown', (e) => {
    const key = e.key;
    if (/[0-9\.\+\-\*\/\%]/.test(key)) appendToDisplay(key);
    if (key === 'Enter') calculate();
    if (key === 'Escape') clearAll();
    if (key === 'Backspace') deleteLast();
});