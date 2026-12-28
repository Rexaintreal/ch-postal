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

const qrToggle = document.getElementById("qr-toggle");

function updateQrSpace() {
    document.querySelectorAll(".desk .sheet").forEach((sheet) => {
        sheet.classList.toggle("has-qr", qrToggle.checked && current === 0);
    });
}


function makeLink() {
    const html = pages.join("<br>")
        .replace(/<div><br><\/div>/g, "<br>")
        .replace(/<br>|<div[^>]*>/g, "\n");
        const text = new DOMParser().parseFromString(html, "text/html").body.textContent;
        const bytes = new TextEncoder().encode(text);
    return `${location.origin}/decode#${btoa(String.fromCharCode(...bytes))}`;
}

qrToggle.addEventListener("change", () => {
    current = 0;
    show();
    editor.dispatchEvent(new Event("input"));
});

function toTellsis(html) {
    const box = document.createElement("div");
    box.innerHTML = html;
    const walker = document.createTreeWalker(box, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
        node.data = node.data
            .replace(/['"“”]/g, "’")
            .replace(/[:;]/g, ",")
            .replace(/[—–]/g, "-");
    }
    return box.innerHTML;
}

function savePages() {
    try {
        localStorage.setItem("pages", JSON.stringify(pages));
    } catch {
        // storage full or blocked we keep working without saving :3
    }
}

function show() {
    editor.innerHTML = pages[current];
    preview.innerHTML = toTellsis(pages[current]);
    count.textContent = `${current + 1} / ${pages.length}`;
    savePages();
    updateQrSpace();
}

try {
    const saved = JSON.parse(localStorage.getItem("pages"));
    if (Array.isArray(saved) && saved.length) pages = saved;
} catch {
    // unreadable save so we start with a blank page instead...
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

            if (range.getBoundingClientRect().bottom > limit) {
                if (isText) range.setStart(node, Math.max(node.data.lastIndexOf(" ", i), node.data.lastIndexOf("\n", i)) + 1);
                range.setEndAfter(editor.lastChild);
                const box = document.createElement("div");
                box.append(range.extractContents());
                return box.innerHTML;
            }
        }
    }
    return "";
}

editor.addEventListener("input", (event) => {
    const emptied = ["", "<br>", "<div><br></div>"].includes(editor.innerHTML);
    if (emptied && event.inputType?.startsWith("delete") && pages.length > 1) {
        removePage();
        return;
    }

    preview.innerHTML = toTellsis(editor.innerHTML);
    pages[current] = editor.innerHTML;
    savePages();

    let rest = takeOverflow();
    if (!rest) return;

    while (rest) {
        pages[current] = editor.innerHTML;
        pages[current + 1] = rest + (pages[current + 1] || "");
        current++;
        show();
        if (!pages[current]) break;
        rest = takeOverflow();
        if (!editor.textContent) { show(); break; }
    }
    editor.focus();
    getSelection().selectAllChildren(editor);
    getSelection().collapseToEnd();
});

const oldTitle = document.title;

document.getElementById("pdf").addEventListener("click", () => {
    if (qrToggle.checked && makeLink().length > 600) {
        alert("This letter is too long for a QR code. Shorten it or untick QR.");
        return;
    }
    const pdfName = document.getElementById("pdf-name").value.trim();
    document.title = pdfName || "My Letter";
    window.print();
});

window.addEventListener("afterprint", () => {
    document.title = oldTitle;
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

function removePage() {
    if (pages.length === 1) {
        pages = [""];
    } else {
        pages.splice(current, 1);
        current = Math.max(current - 1, 0);
    }
    show();
    editor.focus();
}

const dialog = document.getElementById("confirm-delete");

document.getElementById("delete").addEventListener("click", () => {
    dialog.returnValue = "";
    dialog.showModal();
});

dialog.addEventListener("close", () => {
    if (dialog.returnValue === "yes") {
        removePage();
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
        sheet.classList.remove("aged", "vintage", "lined", "plain");
        if (paperStyle.value) {
            sheet.classList.add(paperStyle.value);
        }
    });
});

window.addEventListener("beforeprint", () => {
    const area = document.getElementById("print-area");
    area.innerHTML = "";
    const size = paper.getBoundingClientRect();
    const fontSize = getComputedStyle(paper).fontSize;

    pages.forEach((html, index) => {
        const page = document.createElement("div");
        page.className = paper.className + " print-page";
        page.classList.remove("aged", "vintage", "lined");
        page.classList.add("plain");
        page.style.width = `${size.width}px`;
        page.style.height = `${size.height}px`;
        page.style.fontSize = fontSize;
        page.style.zoom = 793 / size.width;
        page.innerHTML = `<div class="print-text">${toTellsis(html)}</div>`;
        page.classList.remove("has-qr");
        const link = makeLink();
        if (qrToggle.checked && index === 0 && link.length <= 600) {
            const qr = qrcode(0, "M");
            qr.addData(link);
            qr.make();
            page.insertAdjacentHTML("afterbegin",
                `<div class="qr-box">${qr.createSvgTag({ scalable: true })}</div>`);
        }
        area.append(page);
    });
});


editor.addEventListener("drop", (event) => event.preventDefault());