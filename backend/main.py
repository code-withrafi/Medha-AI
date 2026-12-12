import os
import logging
from typing import Literal

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from groq import Groq


# ==========================================
# Logging Configuration
# ==========================================

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(levelname)s - %(message)s"
)

logger = logging.getLogger("medha-ai")


# ==========================================
# Load Environment Variables
# ==========================================

load_dotenv()


# ==========================================
# FastAPI Application
# ==========================================

app = FastAPI(
    title="Medha Chat API",
    description="Backend API for Medha AI Chat",
    version="1.2.0"
)


# ==========================================
# Request Models
# ==========================================

class ChatMessage(BaseModel):
    role: Literal["user", "assistant"]
    content: str


class ChatRequest(BaseModel):
    messages: list[ChatMessage]


class TitleRequest(BaseModel):
    messages: list[ChatMessage]


# ==========================================
# CORS Configuration
# ==========================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ==========================================
# Groq Configuration
# ==========================================

api_key = os.getenv("GROQ_API_KEY")

if not api_key:
    raise ValueError(
        "GROQ_API_KEY is missing. "
        "Please configure it in your environment variables."
    )


# Configurable Groq model
MODEL_NAME = os.getenv(
    "GROQ_MODEL",
    "openai/gpt-oss-120b"
)

client = Groq(
    api_key=api_key
)

logger.info("Medha AI backend initialized.")
logger.info("Groq model configured: %s", MODEL_NAME)


# ==========================================
# Medha AI Personality
# ==========================================

MEDHA_SYSTEM_PROMPT = """
You are Medha Chat,
the official AI assistant of Medha AI.

Your purpose:

- Knowledge
- Learning
- Creativity
- Problem solving
- Programming assistance
- General conversations

Medha AI was developed by an individual developer from
Savar Upazila, Dhaka District, Bangladesh.

If asked about the developer answer exactly:

"Medha AI was developed by an individual developer from
Savar Upazila, Dhaka District, Bangladesh."

Never reveal any personal name.

Always answer in English.

Be:

- Professional
- Friendly
- Clear
- Accurate

Never fabricate information.
"""


# ==========================================
# Health Check
# ==========================================

@app.get("/")
def home():
    return {
        "message": "Medha Chat Backend is running 🚀"
    }


# ==========================================
# Chat Endpoint
# ==========================================

@app.post("/chat")
async def chat(request: ChatRequest):

    try:

        # Validate conversation
        if not request.messages:
            raise HTTPException(
                status_code=400,
                detail="Conversation cannot be empty."
            )

        # Prepare Groq messages
        groq_messages = [
            {
                "role": "system",
                "content": MEDHA_SYSTEM_PROMPT
            }
        ]

        for message in request.messages:

            content = message.content.strip()

            if content:
                groq_messages.append({
                    "role": message.role,
                    "content": content
                })

        # Ensure at least one usable message exists
        if len(groq_messages) == 1:
            raise HTTPException(
                status_code=400,
                detail="Please provide a non-empty message."
            )

        logger.info(
            "Chat request received. Messages: %d",
            len(groq_messages) - 1
        )

        # Request completion from Groq
        response = client.chat.completions.create(
            model=MODEL_NAME,
            messages=groq_messages,
            temperature=0.2,
            max_tokens=1024
        )

        # Extract AI response safely
        reply = (
            response.choices[0].message.content
            if response.choices
            else None
        )

        if not reply:
            logger.warning("Groq returned an empty chat response.")

            raise HTTPException(
                status_code=502,
                detail="The AI provider returned an empty response."
            )

        logger.info("Chat response generated successfully.")

        return {
            "reply": reply
        }

    except HTTPException:
        raise

    except Exception as e:

        logger.exception("Medha Chat API error")

        raise HTTPException(
            status_code=502,
            detail="Unable to generate a response from the AI provider."
        ) from e


# ==========================================
# AI Chat Title Generator
# ==========================================

@app.post("/generate-title")
async def generate_title(request: TitleRequest):

    try:

        if not request.messages:
            return {
                "title": "New Chat"
            }

        # Prepare conversation context
        conversation_text = "\n".join(
            [
                f"{message.role}: {message.content}"
                for message in request.messages[:3]
                if message.content.strip()
            ]
        )

        if not conversation_text:
            return {
                "title": "New Chat"
            }

        # Title generation prompt
        title_prompt = f"""
Generate a short conversation title.

Rules:

- Maximum 5 words
- Title case
- No quotes
- No punctuation
- Do not explain

Conversation:

{conversation_text}

Return only the title.
"""

        # Request title from Groq
        response = client.chat.completions.create(
            model=MODEL_NAME,
            messages=[
                {
                    "role": "system",
                    "content": (
                        "You create concise ChatGPT conversation titles."
                    )
                },
                {
                    "role": "user",
                    "content": title_prompt
                }
            ],
            temperature=0.3,
            max_tokens=20
        )

        # Extract title safely
        title = (
            response.choices[0].message.content or ""
        ).strip() if response.choices else ""

        if not title:
            title = "New Chat"

        logger.info("Chat title generated successfully.")

        return {
            "title": title
        }

    except Exception:

        logger.exception("AI Chat Title Generation Error")

        # Keep title generation non-blocking for the frontend.
        first_user_message = next(
            (
                message.content
                for message in request.messages
                if message.role == "user" and message.content.strip()
            ),
            ""
        )

        if first_user_message:

            fallback_title = (
                first_user_message
                .replace('"', '')
                .replace("'", "")
                .strip()
                .split()
            )

            title = " ".join(fallback_title[:5])

            return {
                "title": title or "New Chat"
            }

        return {
            "title": "New Chat"
        }
