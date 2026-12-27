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