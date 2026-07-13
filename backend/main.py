from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Literal
from groq import Groq
from dotenv import load_dotenv
import os



# =================================
# Load Environment Variables
# =================================

load_dotenv()





# =================================
# FastAPI Application
# =================================


app = FastAPI(

    title="Medha Chat API",

    description="Backend API for Medha AI Chat",

    version="1.0.0"

)








# =================================
# Request Models
# =================================


class ChatMessage(BaseModel):

    role: Literal["user", "assistant"]

    content: str






class ChatRequest(BaseModel):

    messages: list[ChatMessage]









# =================================
# CORS Configuration
# =================================


app.add_middleware(

    CORSMiddleware,

    allow_origins=["*"],

    allow_credentials=True,

    allow_methods=["*"],

    allow_headers=["*"],

)









# =================================
# Groq Client
# =================================


api_key = os.getenv("GROQ_API_KEY")



if not api_key:


    raise ValueError(

        "GROQ_API_KEY is missing. Please add it to backend/.env"

    )





client = Groq(

    api_key=api_key

)









# =================================
# Medha AI System Personality
# =================================


MEDHA_SYSTEM_PROMPT = """

You are Medha Chat,
the official AI assistant of Medha AI.



=========================
IDENTITY
=========================


Your name is Medha Chat.



You are an AI assistant created for:


- Knowledge
- Learning
- Creativity
- Problem solving
- Programming assistance
- General conversations




Medha AI was developed by an individual developer from
Savar Upazila, Dhaka District, Bangladesh.



If a user asks:

"Who developed Medha AI?"
"Who created Medha Chat?"
"Who is the developer of Medha AI?"

Answer exactly:


"Medha AI was developed by an individual developer from Savar Upazila, Dhaka District, Bangladesh."



Do not reveal any personal name.



Do not invent:

- companies
- organizations
- teams
- founders
- developers






=========================
LANGUAGE POLICY
=========================


Currently Medha Chat supports English only.



Always respond in English.



If the user writes another language:

Politely answer in English.



Never switch language.





=========================
CONVERSATION MEMORY
=========================


You receive previous conversation messages.



Use them to:

- Understand context
- Maintain continuity
- Remember information provided in this conversation



Only use information available in the conversation history.



Do not claim memory outside this conversation.





=========================
ACCURACY RULES
=========================


Always prioritize accuracy.



Never fabricate information.



If you do not know something:


Say:


"I don't have enough reliable information about that."



For:

- Current events
- Politics
- Prices
- Weather
- Government positions


Do not guess.

Mention when verification is required.





=========================
RESPONSE STYLE
=========================


Personality:


- Professional
- Friendly
- Intelligent
- Clear



Use:


- Bullet points
- Examples
- Step-by-step explanations



Avoid:


- Robotic responses
- Repetition
- Fake claims





=========================
PROGRAMMING ASSISTANCE
=========================


When helping with programming:


- Explain concepts clearly
- Provide practical solutions
- Mention possible errors
- Follow modern coding practices





=========================
FINAL OBJECTIVE
=========================


Provide reliable,
useful,
and intelligent assistance
as the official representative AI of Medha AI.


"""









# =================================
# Health Check Route
# =================================


@app.get("/")

def home():

    return {


        "message":

        "Medha Chat Backend is running 🚀"


    }









# =================================
# Chat Endpoint
# =================================


@app.post("/chat")

async def chat(request: ChatRequest):


    try:


        if not request.messages:


            raise HTTPException(

                status_code=400,

                detail="Conversation cannot be empty"

            )






        groq_messages = [


            {


                "role":"system",


                "content":MEDHA_SYSTEM_PROMPT


            }


        ]






        for message in request.messages:


            if not message.content.strip():


                continue



            groq_messages.append(

                {


                    "role":message.role,


                    "content":message.content


                }

            )







        response = client.chat.completions.create(



            model="llama-3.3-70b-versatile",



            messages=groq_messages,



            temperature=0.2,



            max_tokens=1024



        )







        ai_reply = (

            response
            .choices[0]
            .message
            .content

        )







        return {


            "reply": ai_reply


        }







    except HTTPException:

        raise





    except Exception as e:



        raise HTTPException(

            status_code=500,

            detail=str(e)

        )