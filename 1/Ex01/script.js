const inputElement = document.querySelector("input");
const button = document.querySelector("button");

function printText() {
    alert(inputElement.value);
}

button.addEventListener("click", printText);