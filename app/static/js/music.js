(() => {
    const AUDIO_SRC = "/static/assets/music/voiceInMyHeart.mp3";
    const TIME_KEY = "bgm_time";
    const PLAYING_KEY = "bgm_playing";

    const audio = new Audio(AUDIO_SRC);
    audio.loop = true;
    audio.volume = 0.4;

    const btn = document.getElementById("music-toggle");

    const savedTIme = parseFloat(localStorage.getItem(TIME_KEY));
    if (!Number.isNaN(savedTIme) && savedTIme > 0) {
        audio.currentTime = savedTIme;
    }

    function updateButton() {
        if(!btn) return;
        btn.textContent = audio.paused ? "Music Off" : "Music On";
        btn.setAttribute("aria-pressed", String(!audio.paused));
    }

    function saveState() {
        try {
            localStorage.setItem(TIME_KEY, String(audio.currentTime));
            localStorage.setItem(PLAYING_KEY, String(!audio.paused));
        } catch {
            // storgae blocked
        }
    }
    setInterval(saveState, 1000);
    window.addEventListener("pagehide", saveState);
    window.addEventListener("beforeunload", saveState);

    // resume if it was playing in prev page
    const shouldPlay = localStorage.getItem(PLAYING_KEY) !== "false";
    if(shouldPlay) {
        audio.play().catch(() => {
            // autoplay blocked cz user didnt click
            updateButton();
        });
    }
    document.addEventListener(
        "pointerdown",
        (event) => {
            if (event.target === btn) return;
            if (audio.paused && localStorage.getItem(PLAYING_KEY) !== "false") {
                audio.play().then(updateButton).catch(() => {});
            }
        },
        { once: true }
    );

    if (btn) {
        btn.addEventListener("click", () => {
            if (audio.paused) {
                audio.play().then(() => {
                    localStorage.setItem(PLAYING_KEY, "true");
                    updateButton();
                }).catch(() => {});
            } else {
                audio.pause();
                localStorage.setItem(PLAYING_KEY, "false");
                updateButton();
            }
        });
    }

    updateButton();
})();