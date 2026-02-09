const numberInput = document.getElementById("numberInput");
const sourceBaseSelect = document.getElementById("sourceBase");
const customSourceBase = document.getElementById("customSourceBase");
const targetBaseInput = document.getElementById("targetBase");
const convertBtn = document.getElementById("convertBtn");
const errorMessage = document.getElementById("errorMessage");

const convertedResult = document.getElementById("convertedResult");
const binaryResult = document.getElementById("binaryResult");
const decimalResult = document.getElementById("decimalResult");
const octalResult = document.getElementById("octalResult");
const hexResult = document.getElementById("hexResult");

sourceBaseSelect.addEventListener("change", () => {
    customSourceBase.disabled = sourceBaseSelect.value !== "custom";
});

convertBtn.addEventListener("click", () => {
    errorMessage.textContent = "";

    const value = numberInput.value.trim();
    if (value === "") {
        showError("Please enter a number.");
        return;
    }

    let sourceBase = sourceBaseSelect.value === "custom"
        ? Number(customSourceBase.value)
        : Number(sourceBaseSelect.value);

    const targetBase = Number(targetBaseInput.value);

    if (isNaN(sourceBase) || sourceBase < 2 || sourceBase > 36) {
        showError("Invalid source base.");
        return;
    }

    if (isNaN(targetBase) || targetBase < 2 || targetBase > 36) {
        showError("Invalid target base.");
        return;
    }

    const decimalValue = parseInt(value, sourceBase);
    if (isNaN(decimalValue)) {
        showError("Invalid number for selected base.");
        return;
    }

    convertedResult.textContent = decimalValue.toString(targetBase).toUpperCase();
    binaryResult.textContent = decimalValue.toString(2);
    decimalResult.textContent = decimalValue.toString(10);
    octalResult.textContent = decimalValue.toString(8);
    hexResult.textContent = decimalValue.toString(16).toUpperCase();
});

function showError(message) {
    errorMessage.textContent = message;
    convertedResult.textContent = "-";
    binaryResult.textContent = "-";
    decimalResult.textContent = "-";
    octalResult.textContent = "-";
    hexResult.textContent = "-";
}
