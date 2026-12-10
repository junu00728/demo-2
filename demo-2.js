const display = document.getElementById("display");

// Function 1: add a number or symbol to the screen
function appendValue(value) {
  display.value += value;
}

// Function 2: calculate the result
function calculate() {
  try {
    if (display.value === "") return;
    display.value = eval(display.value);
  } catch (error) {
    display.value = "Error";
  }
}

// Function 3: clear the screen
function clearDisplay() {
  display.value = "";
}

// Function 4: delete the last character
function deleteLast() {
  display.value = display.value.slice(0, -1);
}