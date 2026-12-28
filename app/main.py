from fastapi import FastAPI, Request, UploadFile, HTTPException
from fastapi.templating import Jinja2Templates
from fastapi.staticfiles import StaticFiles
from io import BytesIO
from pypdf import PdfReader
from app.doll import DollRequest, write_letter
from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.errors import RateLimitExceeded
from slowapi.util import get_remote_address

app = FastAPI()
limiter = Limiter(key_func=get_remote_address)
app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)
templates = Jinja2Templates(directory="app/templates")
app.mount("/static", StaticFiles(directory="app/static"), name="static")


@app.get("/")
def home(request: Request):
    return templates.TemplateResponse(request, "home.html")

@app.get("/about")
def about(request: Request):
    return templates.TemplateResponse(request, "about.html")

@app.get("/write")
def write(request: Request):
    return templates.TemplateResponse(request, "write.html")

@app.get("/decode")
def decode(request: Request):
    return templates.TemplateResponse(request, "decode.html")


@app.post("/api/decode")
def decode_pdf(file: UploadFile):
    data = file.file.read(2_000_001)
    if len(data) > 2_000_000:
        raise HTTPException(413, "File is too big")

    try:
        reader = PdfReader(BytesIO(data))
        pages_text = [page.extract_text() or "" for page in reader.pages]
        full_text = "\n\n".join(pages_text)
    except Exception:
        raise HTTPException(400, "Could not read file. Make sure it is a valid PDF.")

    return {"text": full_text}

@app.post("/api/doll")
@limiter.limit("5/minute")
def doll(request: Request, req: DollRequest):
    try:
        draft = write_letter(req)
    except Exception:
        raise HTTPException(502, "Could not reach the letter-writing service.")

    return {"draft": draft}