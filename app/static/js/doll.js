const dollToggle = document.getElementById("doll-toggle");
const dollBar = document.getElementById("doll-bar");
const dollTo = document.getElementById("doll-to");
const dollFrom = document.getElementById("doll-from");
const dollTone = document.getElementById("doll-tone");
const dollWrite = document.getElementById("doll-write");
const dollStatus = document.getElementById("doll-status");
const loader = document.getElementById("doll-loader");

dollToggle.addEventListener("click", () => {
    dollBar.hidden = !dollBar.hidden;
});

dollWrite.addEventListener("click", async () => {
    const message = editor.innerText.trim();
    const recipient = dollTo.value.trim();
    const sender = dollFrom.value.trim();
    const tone = dollTone.value.trim() || "warm";

    if (!recipient || !message) {
        dollStatus.textContent = "Please enter who it's for and some notes on the sheet.";
        return;
    }

    if (message.length > 1000) {
        dollStatus.textContent = "Please keep your notes under 1000 characters.";
        return;
    }

    dollWrite.disabled = true;
    dollStatus.textContent = "Your Doll is writing...";

    loader.classList.add("show");
    const minimumWait = new Promise((done) => setTimeout(done, 3500));

    try {
        const response = await fetch("/api/doll", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ recipient, sender, message, tone }),
        });

        const result = await response.json();
        await minimumWait;

        if (!response.ok) {
            dollStatus.textContent =
                result.detail ||
                (response.status === 429
                    ? "Too many requests. Please wait a minute."
                    : "Something went wrong.");
            return;
        }

        editor.focus();
        getSelection().selectAllChildren(editor);
        document.execCommand("insertText", false, result.draft);
        dollStatus.textContent = "";
    } catch {
        dollStatus.textContent = "Could not reach the server.";
    } finally {
        loader.classList.remove("show");
        dollWrite.disabled = false;
    }
});
