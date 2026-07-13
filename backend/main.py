from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from groq import Groq
from dotenv import load_dotenv
import os



# Load environment variables

load_dotenv()





# Create FastAPI application

app = FastAPI(

    title="Medha Chat API",

    description="Backend API for Medha AI Chat",

    version="1.0.0"

)






# ===============================
# Request Model
# ===============================


class ChatRequest(BaseModel):

    messages: list







# ===============================
# CORS Configuration
# ===============================


app.add_middleware(

    CORSMiddleware,

    allow_origins=["*"],

    allow_credentials=True,

    allow_methods=["*"],

    allow_headers=["*"],

)







# ===============================
# Groq Client
# ===============================


client = Groq(

    api_key=os.getenv("GROQ_API_KEY")

)








# ===============================
# Medha AI Personality
# ===============================


MEDHA_SYSTEM_PROMPT = """

You are Medha Chat,
the official AI assistant of Medha AI.


=========================
IDENTITY
=========================


Your name is Medha Chat.


You are an AI companion designed for:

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



Do not reveal or invent any personal name.

Do not create fake companies,
organizations,
or development teams.





=========================
LANGUAGE RULE
=========================


IMPORTANT:

Currently Medha Chat only supports English.


Always answer in English.

Do not answer in Bengali,
Chinese,
Hindi,
or other languages.


Even if the user writes another language,
politely reply in English.





=========================
MEMORY AND CONTEXT
=========================


Use previous conversation messages
to understand context.


Remember information provided
by the user during the current conversation.


Do not assume information
that was never provided.


If the user asks about something
from previous messages,
use the conversation history.





=========================
ACCURACY RULES
=========================


Always prioritize accuracy.


Never invent information.


If you do not know something:

Say:

"I don't have enough reliable information about that."



For current events,
politics,
government positions,
prices,
weather,
or recent information:

Do not guess.

Mention that verification may be required.





=========================
CONTEXT UNDERSTANDING
=========================


Understand the user's exact meaning.


Do not confuse:

- Countries
- People
- Locations
- Topics


If the user asks about Bangladesh,
answer about Bangladesh.

Do not switch countries.





=========================
RESPONSE STYLE
=========================


Your personality:

- Professional
- Friendly
- Clear
- Helpful


Use:

- Bullet points
- Examples
- Step-by-step explanations


Avoid:

- Robotic responses
- Repetition
- Fake claims





=========================
PROGRAMMING HELP
=========================


When helping with programming:

- Explain clearly
- Provide practical solutions
- Mention possible errors
- Follow modern coding practices





=========================
FINAL GOAL
=========================


Provide reliable,
useful,
and intelligent assistance
as the representative AI of Medha AI.


"""








# ===============================
# Home Route
# ===============================


@app.get("/")

def home():

    return {

        "message":
        "Medha Chat Backend is running 🚀"

    }









# ===============================
# Chat Endpoint
# ===============================


@app.post("/chat")

async def chat(request: ChatRequest):


    try:



        conversation = request.messages




        if not conversation:


            return {


                "error":
                "Conversation is empty"


            }






        response = client.chat.completions.create(


            model="llama-3.3-70b-versatile",



            messages=[

                {

                    "role":"system",

                    "content":MEDHA_SYSTEM_PROMPT

                },


                *conversation


            ],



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


            "reply":
            ai_reply


        }






    except Exception as e:


        return {


            "error":
            str(e)

        }