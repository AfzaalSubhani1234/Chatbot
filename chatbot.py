
import os
from dotenv import load_dotenv
from google import genai
from google.genai import types

load_dotenv()

api_key = os.getenv("GOOGLE_API_KEY")

if not api_key:
    raise ValueError("GOOGLE_API_KEY not found in .env file")

client = genai.Client(api_key=api_key)


def ask_ai(question: str):
    prompt = f"""
You are an advanced AI assistant.

Provide accurate, professional, and helpful answers.
Use simple English and explain difficult concepts step by step.
Include practical examples when helpful.
For programming questions, provide clean and working code.
Avoid unnecessary information.

User Question:
{question}
"""

    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=prompt,
        config=types.GenerateContentConfig(
            temperature=0.7
        )
    )

    return response.text


question = input("Enter your question: ")

try:
    answer = ask_ai(question)
    print("\nAI Response:\n")
    print(answer)

except Exception as e:
    print(f"\nError: {e}")
