
// Get HTML elements
const temperatureInput = document.getElementById("temperature");
const unitSelect = document.getElementById("unit");
const convertBtn = document.getElementById("convertBtn");

const errorMessage = document.getElementById("errorMessage");
const results = document.getElementById("results");

const celsiusResult = document.getElementById("celsiusResult");
const fahrenheitResult = document.getElementById("fahrenheitResult");
const kelvinResult = document.getElementById("kelvinResult");


// Main conversion function
function convertTemperature() {

    // Read input values
    const inputValue = temperatureInput.value.trim();
    const selectedUnit = unitSelect.value;

    // Reset previous messages
    errorMessage.textContent = "";
    results.hidden = true;

    // Check empty input
    if (inputValue === "") {
        showError("Please enter a temperature value.");
        return;
    }

    // Convert input to number
    const temperature = Number(inputValue);

    // Check invalid input
    if (!Number.isFinite(temperature)) {
        showError("Please enter a valid numeric temperature.");
        return;
    }

    // Convert input into Celsius
    let celsius;

    if (selectedUnit === "celsius") {
        celsius = temperature;
    }

    else if (selectedUnit === "fahrenheit") {
        celsius = (temperature - 32) * 5 / 9;
    }

    else if (selectedUnit === "kelvin") {
        celsius = temperature - 273.15;
    }

    // Check absolute zero
    if (celsius < -273.15) {
        showError(
            "Invalid temperature! It cannot be below absolute zero."
        );
        return;
    }

    // Calculate other units
    const fahrenheit = (celsius * 9 / 5) + 32;
    const kelvin = celsius + 273.15;

    // Display results
    celsiusResult.textContent = formatValue(celsius);
    fahrenheitResult.textContent = formatValue(fahrenheit);
    kelvinResult.textContent = formatValue(kelvin);

    // Show results section
    results.hidden = false;
}


// Display error messages
function showError(message) {
    errorMessage.textContent = message;
}


// Format output to two decimal places
function formatValue(value) {
    // Avoid displaying negative zero
    if (Math.abs(value) < 0.000000001) {
        value = 0;
    }

    return value.toFixed(2);
}


// Convert when button is clicked
convertBtn.addEventListener("click", convertTemperature);


// Also allow Enter key
temperatureInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        convertTemperature();
    }
});
