
from fastapi import FastAPI
from pydantic import BaseModel
from chatbot import ask_ai

app = FastAPI(
    title="Chatbot",
    description="AI-powered Chatbot using Gemini",
    version="1.0.0"
)


class ChatModel(BaseModel):
    message: str


@app.post("/chat")
def chat(data: ChatModel):
    answer = ask_ai(data.message)

    return {
        "question": data.message,
        "answer": answer
    }