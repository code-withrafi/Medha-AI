import axios from "axios";
import type { ChatMessage } from "../types/chat";



const API_URL = "http://localhost:8000";



const api = axios.create({

    baseURL: API_URL,

    headers: {

        "Content-Type": "application/json",

    },

});





interface ChatResponse {

    reply?: string;

    error?: string;

}







export async function sendMessage(

    messages: ChatMessage[]

): Promise<string> {



    try {



        const response = await api.post<ChatResponse>(

            "/chat",

            {

                messages: messages.map((message)=>({


                    role: message.role,


                    content: message.content,


                }))

            }

        );






        if(response.data.error){


            throw new Error(

                response.data.error

            );


        }






        return response.data.reply ?? "";






    }

    catch(error){





        console.error(

            "Medha Chat API Error:",

            error

        );





        throw new Error(

            "Unable to connect with Medha Chat"

        );



    }



}