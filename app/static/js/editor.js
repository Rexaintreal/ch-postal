const box = document.getElementById("textarea");
const preview = document.getElementById("preview");

box.addEventListener("input", () => {
    preview.textContent = box.value;
});