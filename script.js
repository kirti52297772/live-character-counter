const textInput = document.getElementById("textInput");
const charCount = document.getElementById("charCount");
const counter = document.querySelector(".counter");
const maxLength = 150;

textInput.addEventListener("input", () => {
    const length = textInput.value.length;
    charCount.textContent = length;

    counter.classList.remove("warning", "limit");

    if (length >= 120 && length < maxLength) {
        counter.classList.add("warning");
    }

    if (length === maxLength) {
        counter.classList.add("limit");
    }
});
