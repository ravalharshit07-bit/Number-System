const numberInput = document.getElementById("numberInput");
const numberType = document.getElementById("numberType");
const convertBtn = document.getElementById("convertBtn");
const errorMessage = document.getElementById("errorMessage");

const binaryResult = document.getElementById("binaryResult");
const decimalResult = document.getElementById("decimalResult");
const octalResult = document.getElementById("octalResult");
const hexResult = document.getElementById("hexResult");

convertBtn.addEventListener("click", () => {
    errorMessage.textContent = "";

    const value = numberInput.value.trim();
    const type = numberType.value;

    if (value === "") {
        showError("Please enter a number.");
        return;
    }

    let decimalValue;

    if (type === "binary") {
        if (!/^[01]+$/.test(value)) {
            showError("Invalid binary number.");
            return;
        }
        decimalValue = parseInt(value, 2);
    }

    if (type === "decimal") {
        if (!/^[0-9]+$/.test(value)) {
            showError("Invalid decimal number.");
            return;
        }
        decimalValue = parseInt(value, 10);
    }

    if (type === "octal") {
        if (!/^[0-7]+$/.test(value)) {
            showError("Invalid octal number.");
            return;
        }
        decimalValue = parseInt(value, 8);
    }

    if (type === "hexadecimal") {
        if (!/^[0-9a-fA-F]+$/.test(value)) {
            showError("Invalid hexadecimal number.");
            return;
        }
        decimalValue = parseInt(value, 16);
    }

    binaryResult.textContent = decimalValue.toString(2);
    decimalResult.textContent = decimalValue.toString(10);
    octalResult.textContent = decimalValue.toString(8);
    hexResult.textContent = decimalValue.toString(16).toUpperCase();
});

function showError(message) {
    errorMessage.textContent = message;
    binaryResult.textContent = "-";
    decimalResult.textContent = "-";
    octalResult.textContent = "-";
    hexResult.textContent = "-";
}