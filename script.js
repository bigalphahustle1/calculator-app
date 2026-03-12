let display = document.getElementById("display");
let historyDiv = document.getElementById("history");

// Add value to display when button pressed
function press(value) {
    display.value += value;
}

// Clear display
function clearDisplay() {
    display.value = "";
}

// Calculate result and add to history
function calculate() {
    try {
        let result = eval(display.value); // calculate
        // Add to history at the top
        let entry = document.createElement("div");
        entry.textContent = display.value + " = " + result;
        historyDiv.prepend(entry);
        display.value = result;
    } catch {
        display.value = "Error";
    }
}

// Keyboard support
document.addEventListener("keydown", function(event) {
    const allowedKeys = "0123456789+-*/.=C";

    if (allowedKeys.includes(event.key)) {
        if (event.key === "Enter") {
            calculate();
        } else if (event.key.toUpperCase() === "C") {
            clearDisplay();
        } else {
            press(event.key);
        }
    }
});