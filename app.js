let display = document.getElementById("display");
let clearBtn = document.getElementById("clearBtn");

// Light/Dark Mode
function toggleMode() {
    document.body.classList.toggle("light");
}

// Press number/operator
function press(num) {
    display.value += num;
}

// Calculate
function calculate() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Error";
    }
}

// Clear display
function clearDisplay() {
    display.value = "";
}

// -------------------
// Fully working CLEAR:
// Click = single clear
clearBtn.addEventListener("click", clearDisplay);

// Long press = full reset
let pressTimer;
clearBtn.addEventListener("touchstart", () => {
    pressTimer = setTimeout(() => {
        display.value = "";
    }, 600);
});
clearBtn.addEventListener("touchend", () => {
    clearTimeout(pressTimer);
});

// Swipe left/right on display to delete last char
let startX = 0;
display.addEventListener("touchstart", e => { startX = e.touches[0].clientX; });
display.addEventListener("touchend", e => {
    let endX = e.changedTouches[0].clientX;
    if (Math.abs(startX - endX) > 50) {
        display.value = display.value.slice(0, -1);
    }
});
