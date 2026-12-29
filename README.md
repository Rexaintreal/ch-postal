<h1 align="center">C.H Postal Company</h1> <p align="center"> <img src="https://img.shields.io/badge/Python-3776AB?style=flat&logo=python&logoColor=white" alt="Python"/> <img src="https://img.shields.io/badge/FastAPI-009688?style=flat&logo=fastapi&logoColor=white" alt="FastAPI"/> <img src="https://img.shields.io/badge/Jinja2-B41717?style=flat&logo=jinja&logoColor=white" alt="Jinja2"/> <img src="https://img.shields.io/badge/HTML-E34F26?style=flat&logo=html5&logoColor=white" alt="HTML"/> <img src="https://img.shields.io/badge/CSS-1572B6?style=flat&logo=css3&logoColor=white" alt="CSS"/> <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black" alt="JavaScript"/> <img src="https://img.shields.io/badge/License-MIT-green?style=flat" alt="MIT License"/> </p>

C.H Postal Company is a Violet Evergarden themed web app for writing letters and converting them into the Language of Leiden (Tellsis script)!!. You can save your letters as A4 letter pdfs which you can print and give it to your loved ones, they can then decode them back using the decode page. orrrr you could actually ask a *DOLL* (an AI) to draft a letter and ghostwrite for you.

<p align="center"> <img src="app/static/assets/page.png" alt="C.H Postal Company Preview" width="800"/> </p>

## Live Links

- **Vercel:** https://ch-postal.vercel.app/
- **Render:** https://ch-postal.onrender.com/ (kept awake 24/7 with UptimeRobot yaya!)

## Features (cool stuff :3)

- **Live Tellsis preview** with typewriter and handwriting font styles
- **Multi-page A4 editor** with automatic overflow, pagination, and paper themes (Folded, Aged, Vintage, Lined, Plain)
- **PDF export and decoding** using browser print and in-memory `pypdf` extraction
- **Doll mode** using Hack Club AI to draft letters from short notes, with optional sender name and rate limiting (`5/minute`)
- **Optional QR code** encoding a shareable `/decode` link on the first page of printed letters
- **Browser draft saving** via `localStorage` so navigating between pages keeps your letter

## Tech Stack (nerdy stuff :D)

- **Backend:** Python, FastAPI, Jinja2, Pydantic, SlowAPI
- **AI:** OpenAI SDK (via [Hack Club AI](https://ai.hackclub.com/dashboard) proxy)
- **PDF:** pypdf
- **Frontend:** HTML, CSS, JavaScript, [qrcode-generator](https://cdnjs.com/libraries/qrcode-generator)

## Running it locally

1. Clone the repo:

```bash
git clone https://github.com/Rexaintreal/ch-postal.git
cd ch-postal
```

2. Install the dependencies:

```bash
pip install -r requirements.txt
```

3. Create a `.env` file with your Hack Club AI key and model:

```env
AI_KEY=your_api_key
AI_MODEL=your_model_name
```

4. Start the app:

```bash
fastapi dev app/main.py
```

Then open http://127.0.0.1:8000 in your browser.

To test QR codes from a phone on the same Wi-Fi, run:

```bash
fastapi dev app/main.py --host 0.0.0.0
```

## How it works (the behind the scenes stuff :o)

The editor converts whatever you type into the Tellsis script font while keeping the real text around so you can export a clean A4 PDF and still decode it later! The trickiest part was getting the multi-page overflow and pagination to actually behave like real paper (pushing text to the next page when one fills up and squeezing an optional QR code onto page 1 so you can scan it straight into `/decode`).

On the backend, FastAPI serves all the pages, uses `pypdf` in memory to pull text back out of uploaded PDFs, and sends *Doll* ghostwriting requests to Hack Club AI with a `5/minute` rate limit via SlowAPI so nobody spams it.

## AI use

- **Background music (`music.js`):** Used AI to help write the logic for playing the music, saving where it left off in `localStorage`, and keeping it going smoothly when you switch pages 
- **Color palette:** Used AI to help pick out the Violet Evergarden color palette for the theme 
- Everything else (the layout, FastAPI routes, Tellsis editor/pagination logic, PDF export/decoding, and QR codes) is mine!

## Project structure (made using tree /f)

```text
app/
    main.py                   FastAPI routes and API endpoints
    doll.py                   AI Doll request schema and prompt logic
    static/
        assets/               Background video, brooch cursor, music, and preview image
        css/main.css          All styles and print rules
        fonts/                Tellsis regular and handwriting .ttf files
        js/
            decode.js         PDF upload and QR hash decoding
            doll.js           Doll bar controls and loader overlay
            editor.js         Pagination, overflow, Tellsis swap, and PDF print
            music.js          Background music toggle and position saving
    templates/
        home.html             Landing page
        write.html            Letter editor and preview
        decode.html           PDF and link decoder
        about.html            Credits, privacy, and links
requirements.txt
```

## Credits

- Font: [Language of Tellsis (Nunkish)](https://www.pixiv.net/en/artworks/80811078) by [よづき (零ノ幻想)](https://www.pixiv.net/en/users/776054), @kkyane, discovered via [r/VioletEvergarden](https://www.reddit.com/r/VioletEvergarden/comments/g2ofnj/found_a_free_nunkish_violet_evergarden_alphabet/)
- Loading GIF: [Violet Evergarden typewriter footage](https://tenor.com/view/violet-evergarden-violet-metal-hands-metal-arms-typewriter-gif-26788849), via Tenor
- Background live wallpaper: [Violet Evergarden In The Woods](https://www.desktophut.com/Violet-Evergarden-In-The-Woods-HD-Live-Wallpaper-For-PC), via DesktopHut
- Background GIF: [via GIPHY](https://giphy.com/gifs/9FW5Sd0yNi7Fqa686b)
- Cursor artwork: [Violet Evergarden brooch](https://in.pinterest.com/pin/602989837644939749/), via Pinterest
- Background music: "Voice in My Heart" ([YouTube](https://www.youtube.com/watch?v=XjKTdRK07O0))
- AI: [Hack Club AI](https://ai.hackclub.com/dashboard)
- QR codes: [qrcode-generator](https://cdnjs.com/libraries/qrcode-generator), via cdnjs

This is an unofficial fan project (ofc bleh) not affiliated with the rights holders of Violet Evergarden (im not the part of the team so sad :(  )).

## Privacy

Doll notes are sent to an AI provider and uploaded PDFs are used only to extract their text and are not kept by the app. Letter drafts are stored in your browser via `localStorage`.

## License

MIT

## Author

Built by **Saurabh Tiwari**

- GitHub: [Rexaintreal](https://github.com/Rexaintreal)
- Portfolio: [Link](https://saurabhcodesawfully.pythonanywhere.com/)
- LinkedIn: [saurabhcodesawfully](https://linkedin.com/in/saurabhcodesawfully)