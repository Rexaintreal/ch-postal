document.querySelectorAll("[data-cmd]").forEach((button) => {
    button.addEventListener("mousedown", (event) => {
        event.preventDefault();
        document.execCommand(button.dataset.cmd);
    });
});


const editor = document.getElementById("editor");
const preview = document.getElementById("preview");

editor.addEventListener("input", () => {
    preview.innerHTML = editor.innerHTML;
});

editor.addEventListener("paste", (event) => {
    event.preventDefault();
    const text = event.clipboardData.getData("text/plain");
    document.execCommand("insertText", false, text);
});

editor.addEventListener("keydown", (event) => {
    if (event.key === "Tab" ) {
        event.preventDefault();
        document.execCommand("insertText", false, "\t");
    }
});

const style = document.getElementById("style");
const paper = document.querySelector(".paper");

style.addEventListener("change", () => {
    paper.classList.toggle("handwriting", style.value === "handwritten");
});