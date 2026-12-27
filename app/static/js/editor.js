document.querySelectorAll("[data-cmd]").forEach((button) => {
    button.addEventListener("mousedown", (event) => {
        event.preventDefault();
        document.execCommand(button.dataset.cmd);
        editor.dispatchEvent(new Event("input"));
    });
});


const editor = document.getElementById("editor");
const preview = document.getElementById("preview");

let pages = [""];
let current = 0;
const count = document.getElementById("count");

function show() {
    editor.innerHTML = pages[current];
    preview.innerHTML = pages[current];
    count.textContent = `${current + 1} / ${pages.length}`;
}

show();

editor.addEventListener("input", () => {
    preview.innerHTML = editor.innerHTML;
    pages[current] = editor.innerHTML;
});

document.getElementById("add").addEventListener("click", () => {
    pages.push("");
    current = pages.length - 1;
    show();
});

document.getElementById("prev").addEventListener("click", () => {
    if (current > 0) {
        current--;
        show();
    }
});

document.getElementById("next").addEventListener("click", () => {
    if (current < pages.length - 1) {
        current++;
        show();
    }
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


const paperStyle = document.getElementById("paper-style");

paperStyle.addEventListener("change", () => {
    paper.classList.remove("aged", "vintage", "lined");
    if (paperStyle.value) {
        paper.classList.add(paperStyle.value)
    }
});