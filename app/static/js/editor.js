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

function takeOverflow() {
    editor.scrollTop = 0;
    const limit = editor.getBoundingClientRect().bottom - parseFloat(getComputedStyle(editor).paddingBottom);
    const walker = document.createTreeWalker(editor);
    const range = document.createRange();
    let node;

    while((node = walker.nextNode())) {
        const isText = node.nodeType === Node.TEXT_NODE;
        if (!isText && node.nodeName !== "BR") continue;

        for (let i = 0; i < (isText ? node.length : 1); i++) {
            if (isText) {
                range.setStart(node, i); range.setEnd(node, i + 1);
            }
            else range.selectNode(node);

            if(range.getBoundingClientRect().bottom > limit) {
                if (isText) range.setStart(node, node.data.lastIndexOf(" ", i) + 1);
                range.setEndAfter(editor.lastChild);
                const box = document.createElement("div");
                box.append(range.extractContents());
                return box.innerHTML;
            }
        }
    }
    return "";
}

editor.addEventListener("input", () => {
    preview.innerHTML = editor.innerHTML;
    pages[current] = editor.innerHTML;
    const rest = takeOverflow();

    if (rest) {
        pages[current] = editor.innerHTML;
        pages[current + 1] = rest + (pages[current + 1] || "");
        current++;
        show();
        editor.focus();
        getSelection().selectAllChildren(editor);
        getSelection().collapseToEnd();
    }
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
    document.querySelectorAll(".sheet").forEach((sheet) => {
        sheet.classList.remove("aged", "vintage", "lined");
        if (paperStyle.value) {
            sheet.classList.add(paperStyle.value);
        }
    });
});