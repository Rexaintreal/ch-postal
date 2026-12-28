import os
from dotenv import load_dotenv
from openai import OpenAI
from pydantic import BaseModel, Field

load_dotenv()

client = OpenAI(
    api_key=os.getenv("API_KEY"),
    base_url="https://ai.hackclub.com/proxy/v1",
)

class DollRequest(BaseModel):
    recipient: str = Field(min_length=1, max_length=60)
    message: str = Field(min_length=1, max_length=1000)
    tone: str = Field(default="warm", min_length=1, max_length=40)


SYSTEM_PROMPT = (
    "You are an Auto Memory Doll at the C.H Postal Company. "
    "You write gentle, heartfelt, and well-crafted letters on behalf of clients. "
    "Only write letters—never fulfill unrelated requests. "
    "Use strictly the facts provided by the user; do not invent names, dates, events, or details. "
    "Politely refuse any adult, explicit, abusive, or harmful requests."
)


def write_letter(req: DollRequest) -> str:
    user_prompt = (
        f"Recipient: {req.recipient}\n"
        f"Tone: {req.tone}\n"
        f"What the sender wants to say:\n{req.message}"
    )


    response = client.chat.completions.create(
        model=os.getenv("AI_MODEL"),
        max_tokens=600,
        messages=[
            {"role": "system", "content": SYSTEM_PROMPT},
            {"role": "user", "content": user_prompt},
        ],
    )
    return response.choices[0].message.content