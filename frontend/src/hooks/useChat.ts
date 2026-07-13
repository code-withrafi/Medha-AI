import { useEffect, useState } from "react";

import { sendMessage } from "../services/api";

import type { ChatMessage } from "../types/chat";



const STORAGE_KEY = "medha_chat_history";

const MAX_MESSAGES = 100;






export function useChat() {



    const [messages, setMessages] = useState<ChatMessage[]>(() => {



        const savedMessages = localStorage.getItem(

            STORAGE_KEY

        );




        if(savedMessages){


            try {


                return JSON.parse(savedMessages);



            }

            catch(error){



                console.error(

                    "Failed to load chat history:",

                    error

                );



                localStorage.removeItem(

                    STORAGE_KEY

                );



            }


        }




        return [];



    });







    const [isLoading, setIsLoading] = useState(false);









    // Save chat history

    useEffect(() => {



        const cleanMessages = messages.filter(

            (message)=> !message.isTyping

        );





        const limitedMessages = cleanMessages.slice(

            -MAX_MESSAGES

        );






        localStorage.setItem(

            STORAGE_KEY,

            JSON.stringify(limitedMessages)

        );





    }, [messages]);













    async function sendUserMessage(

        content:string

    ){





        const userMessage: ChatMessage = {



            id: crypto.randomUUID(),



            role:"user",



            content,



            timestamp:Date.now(),



        };









        const updatedConversation = [



            ...messages,

            userMessage



        ];









        setMessages(updatedConversation);





        setIsLoading(true);








        const typingMessage: ChatMessage = {



            id:crypto.randomUUID(),



            role:"assistant",



            content:"",



            timestamp:Date.now(),



            isTyping:true,



        };







        setMessages([



            ...updatedConversation,

            typingMessage



        ]);









        try {






            const historyForAI = updatedConversation.filter(

                (message)=>

                    !message.isTyping

            );







            const aiResponse = await sendMessage(

                historyForAI

            );








            const assistantMessage: ChatMessage = {



                id:crypto.randomUUID(),



                role:"assistant",



                content:aiResponse,



                timestamp:Date.now(),



                isTyping:false,



            };








            setMessages((previous)=>



                previous.map((message)=>



                    message.isTyping

                    ?

                    assistantMessage

                    :

                    message



                )



            );









        }

        catch(error){






            console.error(

                "Chat Error:",

                error

            );








            const errorMessage:ChatMessage = {



                id:crypto.randomUUID(),



                role:"assistant",



                content:

                "Sorry, I could not connect to Medha Chat right now.",



                timestamp:Date.now(),



                isTyping:false,



            };









            setMessages((previous)=>



                previous.map((message)=>



                    message.isTyping

                    ?

                    errorMessage

                    :

                    message



                )



            );






        }

        finally {



            setIsLoading(false);



        }




    }












    function clearChat(){





        setMessages([]);





        localStorage.removeItem(

            STORAGE_KEY

        );



    }












    return {



        messages,



        isLoading,



        sendUserMessage,



        clearChat,



    };



}