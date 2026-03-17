let display = document.getElementById("display");

// Add value from button
function appendValue(value) {
    display.value += value;
}

// Clear display
function clearDisplay() {
    display.value = "";
}

// Backspace (button)
function backspace() {
    display.value = display.value.slice(0, -1);
}

// Calculate result
function calculate() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Error";
    }
}

// 🎯 Keyboard Support
document.addEventListener("keydown", function (event) {
    const key = event.key;

    // Allow numbers and operators
    if (
        (key >= "0" && key <= "9") ||
        key === "+" ||
        key === "-" ||
        key === "*" ||
        key === "/" ||
        key === "."
    ) {
        display.value += key;
    }

    // Enter → Calculate
    else if (key === "Enter") {
        event.preventDefault();
        calculate();
    }

    // Backspace → Delete last character
    else if (key === "Backspace") {
        event.preventDefault();
        backspace();
    }

    // Escape → Clear
    else if (key === "Escape") {
        clearDisplay();
    }
}); 