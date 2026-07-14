import axios, {
    AxiosError
} from "axios";


import type {
    ChatMessage
} from "../types/chat";





// =================================
// Backend URL
// =================================


const API_URL = import.meta.env.VITE_API_URL;






if (!API_URL) {

    throw new Error(
        "VITE_API_URL is not configured"
    );

}








const api = axios.create({

    baseURL: API_URL,

    headers: {

        "Content-Type": "application/json",

    },

});









// =================================
// Response Types
// =================================


interface ChatResponse {

    reply?: string;

    error?: string;

}



interface TitleResponse {

    title?: string;

    error?: string;

}



interface HealthResponse {

    message: string;

}









// =================================
// Format Messages
// =================================


function formatMessages(

    messages: ChatMessage[]

){


    return messages.map(message => ({


        role: message.role,


        content: message.content


    }));


}









// =================================
// Error Handler
// =================================


function getErrorMessage(

    error: unknown

){


    if(error instanceof AxiosError){


        return (

            error.response?.data?.detail

            ||

            error.response?.data?.error

            ||

            error.message

        );


    }





    if(error instanceof Error){


        return error.message;


    }





    return "Unknown error";


}









// =================================
// Backend Health Check
// =================================


export async function checkBackend()

: Promise<string> {


    try{


        const response = await api.get<HealthResponse>(

            "/"

        );



        return response.data.message;



    }

    catch(error){



        throw new Error(

            getErrorMessage(error)

        );


    }


}









// =================================
// Send Chat Message
// =================================


export async function sendMessage(

    messages: ChatMessage[]

): Promise<string> {


    try{



        if(messages.length === 0){


            throw new Error(

                "Conversation is empty"

            );


        }







        const response = await api.post<ChatResponse>(


            "/chat",


            {


                messages:

                formatMessages(messages)


            }


        );








        if(response.data.error){


            throw new Error(

                response.data.error

            );


        }







        return (

            response.data.reply

            ||

            ""

        );



    }

    catch(error){



        console.error(

            "Medha Chat API Error:",

            error

        );





        throw new Error(

            getErrorMessage(error)

        );


    }


}









// =================================
// AI Chat Title Generator
// =================================


export async function generateChatTitle(

    messages: ChatMessage[]

): Promise<string> {



    try{



        if(messages.length === 0){


            return "New Chat";


        }







        const response = await api.post<TitleResponse>(


            "/generate-title",


            {


                messages:

                formatMessages(messages)


            }


        );







        if(response.data.error){


            throw new Error(

                response.data.error

            );


        }








        return (

            response.data.title?.trim()

            ||

            "New Chat"

        );



    }

    catch(error){



        console.error(

            "AI Title Generation Error:",

            error

        );







        // fallback title


        const firstUserMessage = messages.find(


            message =>

            message.role === "user"


        );







        if(firstUserMessage){



            const fallback = firstUserMessage.content


                .replace(

                    /[^a-zA-Z0-9\s]/g,

                    ""

                )


                .trim()


                .split(/\s+/)


                .slice(0,5)


                .join(" ");







            return fallback || "New Chat";


        }







        return "New Chat";


    }


}