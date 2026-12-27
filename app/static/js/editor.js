function connect(inputId, outputId) {
    const box = document.getElementById(inputId);
    const out = document.getElementById(outputId);

    box.addEventListener("input", () => {
        out.textContent = box.value;
    });
}

connect("textarea", "preview")
connect("to", "out-to")
connect("from", "out-from")

const style = document.getElementById("style");
const paper = document.querySelector(".paper");

style.addEventListener("change", () => {
    paper.classList.toggle("handwriting", style.value === "handwritten");
});