const fileInput = document.getElementById("file");
const decodeBtn = document.getElementById("decode-btn");
const letterDiv = document.getElementById("letter");
const errorEl = document.getElementById("error");

decodeBtn.addEventListener("click", async () => {
    errorEl.textContent = "";
    letterDiv.textContent = "";

    const selectedFile = fileInput.files[0];
    if (!selectedFile) {
        errorEl.textContent = "Please choose a PDF file first.";
        return;
    }
    const body = new FormData();
    body.append("file", selectedFile);

    try {
        const response = await fetch("/api/decode", { method: "POST", body });
        const result = await response.json();

        if (!response.ok) {
            errorEl.textContent = result.detail || "Something went wrong.";
            return;
        }

        letterDiv.textContent = result.text;
    } catch {
        errorEl.textContent = "Could not reach the server.";
    }
});


if (location.hash) {
    try {
        const bytes = Uint8Array.from(atob(location.hash.slice(1)), (c) => c.charCodeAt(0));
        letterDiv.textContent = new TextDecoder().decode(bytes);
    } catch {
        errorEl.textContent = "This letter link is broken.";
    }
}