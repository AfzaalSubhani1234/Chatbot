from fastapi import FastAPI
from pydantic import BaseModel
from chatbot import ask_ai
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="Chatbot",
    description="AI-powered Chatbot using Gemini",
    version="1.0.0"
)

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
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
