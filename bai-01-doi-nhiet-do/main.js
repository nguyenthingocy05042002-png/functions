// Bài 1 - Đổi nhiệt độ
const temperatureInput = document.getElementById("temperature");
const directionSelect = document.getElementById("direction");
const convertButton = document.getElementById("btn-convert");
const resultElement = document.getElementById("result");

// Hàm có tham số, có giá trị trả về
function toCelsius(fahrenheit) {
    return (5 / 9) * (fahrenheit - 32);
}
function toFahrenheit(celsius) {
    return celsius * 9 / 5 + 32;
}

// Làm tròn 1 chữ số thập phân
function roundOneDecimal(value) {
    return Math.round(value * 10) / 10;
}

// Hàm không có return: chỉ hiển thị, giá trị trả về là undefined
function showMessage(text) {
    resultElement.textContent = text;
}
convertButton.addEventListener("click", function () {
    const value = Number(temperatureInput.value);

    if (temperatureInput.value.trim() === "" || Number.isNaN(value)) {
        showMessage("Vui lòng nhập nhiệt độ là một số.");
    } else if (directionSelect.value === "f-to-c") {
        const celsius = roundOneDecimal(toCelsius(value));
        showMessage(value + "°F =" + celsius + "°C");
    } else {
        const fahrenheit = roundOneDecimal(toFahrenheit(value));
        showMessage(value + "°C = " + fahrenheit + "°F");
    }
});