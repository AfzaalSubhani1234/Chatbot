from fastapi import FastAPI

app = FastAPI(
    title="Chatbot"
)


@app.get("/")
def home():
    return {
        "message": "Hello"
    }
