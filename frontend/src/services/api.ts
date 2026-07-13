import axios from "axios";

import type { ChatMessage } from "../types/chat";



const API_URL = "http://localhost:8000";



const api = axios.create({

    baseURL: API_URL,

    headers: {

        "Content-Type": "application/json",

    },

});






export async function sendMessage(

    messages: ChatMessage[]

): Promise<string> {



    try {


        const response = await api.post(

            "/chat",

            {

                messages: messages.map((message) => ({

                    role: message.role,

                    content: message.content,

                }))

            }

        );





        return response.data.reply;





    } catch (error) {



        console.error(

            "Medha Chat API Error:",

            error

        );





        throw new Error(

            "Unable to connect with Medha Chat"

        );



    }



}