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

    version="1.1.0"

)









# =================================
# Request Models
# =================================


class ChatMessage(BaseModel):

    role: Literal["user", "assistant"]

    content:str







class ChatRequest(BaseModel):

    messages:list[ChatMessage]









class TitleRequest(BaseModel):

    messages:list[ChatMessage]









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


api_key=os.getenv("GROQ_API_KEY")



if not api_key:


    raise ValueError(

        "GROQ_API_KEY is missing. Please add it to backend/.env"

    )





client=Groq(

    api_key=api_key

)









# =================================
# Medha AI Personality
# =================================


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


"Medha AI was developed by an individual developer from Savar Upazila, Dhaka District, Bangladesh."



Never reveal any personal name.



Always answer in English.



Be:

- Professional
- Friendly
- Clear
- Accurate



Never fabricate information.



"""









# =================================
# Health Check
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

async def chat(

    request:ChatRequest

):


    try:



        if not request.messages:


            raise HTTPException(

                status_code=400,

                detail="Conversation cannot be empty"

            )







        groq_messages=[



            {


                "role":"system",


                "content":MEDHA_SYSTEM_PROMPT


            }



        ]







        for message in request.messages:



            if message.content.strip():



                groq_messages.append(


                    {


                        "role":message.role,


                        "content":message.content


                    }


                )







        response=client.chat.completions.create(



            model="llama-3.3-70b-versatile",



            messages=groq_messages,



            temperature=0.2,



            max_tokens=1024



        )







        return {



            "reply":

            response
            .choices[0]
            .message
            .content



        }







    except HTTPException:


        raise






    except Exception as e:



        raise HTTPException(


            status_code=500,


            detail=str(e)


        )













# =================================
# AI Chat Title Generator
# =================================


@app.post("/generate-title")

async def generate_title(

    request:TitleRequest

):


    try:



        if not request.messages:


            return {


                "title":"New Chat"


            }







        conversation_text="\n".join(



            [

                f"{message.role}: {message.content}"

                for message in request.messages[:3]

            ]



        )








        title_prompt=f"""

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









        response=client.chat.completions.create(



            model="llama-3.3-70b-versatile",



            messages=[


                {


                    "role":"system",


                    "content":

                    "You create concise ChatGPT conversation titles."


                },


                {


                    "role":"user",


                    "content":title_prompt


                }



            ],



            temperature=0.3,



            max_tokens=20



        )








        title=(

            response

            .choices[0]

            .message

            .content

            .strip()

        )







        if not title:



            title="New Chat"







        return {



            "title":title



        }







    except Exception as e:



        raise HTTPException(


            status_code=500,


            detail=str(e)


        )