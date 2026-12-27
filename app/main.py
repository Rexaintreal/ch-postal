from fastapi import FastAPI
from fastapi import Request
from fastapi.templating import Jinja2Templates
from fastapi.staticfiles import StaticFiles

app = FastAPI()
templates = Jinja2Templates(directory="app/templates")
app.mount("/static", StaticFiles(directory="app/static"), name="static")


@app.get("/")
def home(request: Request):
    return templates.TemplateResponse(request, "home.html")

@app.get("/about")
def about():
    return {"about": "Fan Website based on Violet Evergarden"}

@app.get("/write")
def write(request: Request):
    return templates.TemplateResponse(request, "write.html")