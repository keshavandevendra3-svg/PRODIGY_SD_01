document.addEventListener("DOMContentLoaded", () => {

    const convertButton = document.getElementById("convertButton");
    const temperatureInput = document.getElementById("temperatureInput");
    const unitSelect = document.getElementById("unitSelect");
    const messageBox = document.getElementById("messageBox");
    const convertedSection = document.getElementById("convertedSection");

    const celsiusOutput = document.getElementById("celsiusOutput");
    const fahrenheitOutput = document.getElementById("fahrenheitOutput");
    const kelvinOutput = document.getElementById("kelvinOutput");


    function showMessage(msg, color = "#ffd166") {
        messageBox.textContent = msg;
        messageBox.style.color = color;
    }


    function convertTemperature() {

        const temp = parseFloat(temperatureInput.value);
        const unit = unitSelect.value;

        // Validation
        if (temperatureInput.value.trim() === "") {
            showMessage("⚠ Please enter temperature");
            convertedSection.classList.remove("active");
            return;
        }

        if (isNaN(temp)) {
            showMessage("⚠ Invalid number!", "#ff6b6b");
            convertedSection.classList.remove("active");
            return;
        }

        showMessage(""); // clear message

        let celsius, fahrenheit, kelvin;

        switch (unit) {
            case "celsius":
                celsius = temp;
                fahrenheit = (temp * 9/5) + 32;
                kelvin = temp + 273.15;
                break;

            case "fahrenheit":
                celsius = (temp - 32) * 5/9;
                fahrenheit = temp;
                kelvin = celsius + 273.15;
                break;

            case "kelvin":
                if (temp < 0) {
                    showMessage("⚠ Kelvin cannot be negative!", "#ff6b6b");
                    return;
                }
                celsius = temp - 273.15;
                fahrenheit = (celsius * 9/5) + 32;
                kelvin = temp;
                break;
        }

        // Update UI
        celsiusOutput.textContent = celsius.toFixed(2) + " °C";
        fahrenheitOutput.textContent = fahrenheit.toFixed(2) + " °F";
        kelvinOutput.textContent = kelvin.toFixed(2) + " K";

        // Animation restart
        convertedSection.classList.remove("active");
        void convertedSection.offsetWidth;
        convertedSection.classList.add("active");
    }


    // Button click
    convertButton.addEventListener("click", convertTemperature);

    // Press Enter key
    temperatureInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") convertTemperature();
    });

});