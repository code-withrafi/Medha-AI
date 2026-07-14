import { 
    useEffect,
    useState
} from "react";


import { 
    sendMessage,
    generateChatTitle
} from "../services/api";


import type { ChatMessage } from "../types/chat";

import type { ChatSession } from "../types/chatSession";







const STORAGE_KEY = "medha_chat_sessions";

const ACTIVE_SESSION_KEY = "medha_active_session";

const MAX_MESSAGES = 100;









function createSession():ChatSession{


    return{


        id:crypto.randomUUID(),


        title:"New Chat",


        messages:[],


        createdAt:Date.now(),


        updatedAt:Date.now(),


        preview:""


    };


}









function getPreview(

    messages:ChatMessage[]

){



    const lastUserMessage =

    [...messages]

    .reverse()

    .find(

        message=>

        message.role==="user"

    );





    return (

        lastUserMessage

        ?.content

        .slice(

            0,

            60

        )

        ||

        ""

    );


}









export function useChat(){







    const [

        sessions,

        setSessions

    ] = useState<ChatSession[]>(()=>{



        const saved = localStorage.getItem(

            STORAGE_KEY

        );





        if(saved){



            try{


                return JSON.parse(saved);



            }

            catch{


                localStorage.removeItem(

                    STORAGE_KEY

                );


            }


        }







        return [

            createSession()

        ];



    });












    const [

        activeSessionId,

        setActiveSessionId

    ] = useState<string>(()=>{


        return (

            localStorage.getItem(

                ACTIVE_SESSION_KEY

            )

            ||

            ""

        );


    });









    const [

        isLoading,

        setIsLoading

    ] = useState(false);









    const activeSession = sessions.find(

        session=>

        session.id===activeSessionId

    );







    const messages =

    activeSession?.messages ?? [];















    useEffect(()=>{


        if(

            !activeSessionId &&

            sessions.length

        ){



            setActiveSessionId(

                sessions[0].id

            );


        }



    },[sessions,activeSessionId]);












    useEffect(()=>{


        localStorage.setItem(

            STORAGE_KEY,

            JSON.stringify(

                sessions

            )

        );



    },[sessions]);












    useEffect(()=>{


        localStorage.setItem(

            ACTIVE_SESSION_KEY,

            activeSessionId

        );


    },[activeSessionId]);















    function updateMessages(

        sessionId:string,

        newMessages:ChatMessage[]

    ){





        setSessions(prev=>



            prev.map(session=>



                session.id===sessionId



                ?



                {


                    ...session,


                    messages:

                    newMessages

                    .filter(

                        msg=>

                        !msg.isTyping

                    )

                    .slice(

                        -MAX_MESSAGES

                    ),




                    preview:

                    getPreview(

                        newMessages

                    ),



                    updatedAt:

                    Date.now()


                }



                :



                session



            )



        );



    }















    async function sendUserMessage(

        content:string

    ){



        if(

            !activeSession ||

            !content.trim()

        )

            return;









        const userMessage:ChatMessage={



            id:crypto.randomUUID(),



            role:"user",



            content:content.trim(),



            timestamp:Date.now(),



            sessionId:activeSession.id



        };







        const conversation=[

            ...messages,

            userMessage

        ];







        updateMessages(

            activeSession.id,

            conversation

        );







        await generateAIResponse(

            activeSession.id,

            conversation

        );



    }














    async function generateAIResponse(

        sessionId:string,

        conversation:ChatMessage[]

    ){



        setIsLoading(true);







        try{





            const response = await sendMessage(

                conversation

            );








            const assistantMessage:ChatMessage={



                id:crypto.randomUUID(),



                role:"assistant",



                content:response,



                timestamp:Date.now(),



                sessionId



            };







            const updatedConversation=[


                ...conversation,


                assistantMessage


            ];







            updateMessages(

                sessionId,

                updatedConversation

            );













            /*
                AI Title Generation
            */


            const currentSession = sessions.find(

                session=>

                session.id===sessionId

            );






            if(

                currentSession &&

                currentSession.title==="New Chat" &&

                conversation.length===1

            ){



                const aiTitle = await generateChatTitle(

                    updatedConversation

                );







                setSessions(prev=>



                    prev.map(session=>



                        session.id===sessionId



                        ?



                        {


                            ...session,


                            title:aiTitle,


                            updatedAt:Date.now()


                        }



                        :



                        session



                    )



                );



            }








        }


        catch(error){



            console.error(

                "Medha AI Error:",

                error

            );







            updateMessages(

                sessionId,

                [

                    ...conversation,

                    {


                        id:crypto.randomUUID(),


                        role:"assistant",


                        content:

                        "Sorry, I could not connect to Medha Chat right now.",


                        timestamp:Date.now(),


                        sessionId


                    }


                ]

            );



        }






        finally{


            setIsLoading(false);


        }


    }













    async function regenerateResponse(

        assistantId:string

    ){



        const index = messages.findIndex(

            message=>

            message.id===assistantId

        );





        if(index===-1)

            return;







        await generateAIResponse(

            activeSessionId,

            messages.slice(

                0,

                index

            )

        );



    }













    function createNewChat(){



        const newSession=createSession();





        setSessions(prev=>[

            newSession,

            ...prev

        ]);





        setActiveSessionId(

            newSession.id

        );


    }












    function switchChat(

        id:string

    ){


        setActiveSessionId(id);


    }












    function deleteChat(

        id:string

    ){



        setSessions(prev=>{


            const remaining = prev.filter(

                session=>

                session.id!==id

            );






            if(

                remaining.length===0

            ){



                const fresh=createSession();



                setActiveSessionId(

                    fresh.id

                );



                return [

                    fresh

                ];

            }







            if(

                id===activeSessionId

            ){



                setActiveSessionId(

                    remaining[0].id

                );


            }





            return remaining;



        });



    }












    function renameChat(

        id:string,

        title:string

    ){



        if(!title.trim())

            return;






        setSessions(prev=>



            prev.map(session=>



                session.id===id



                ?



                {


                    ...session,


                    title:title.trim(),


                    updatedAt:Date.now()


                }



                :



                session



            )



        );


    }













    function clearChat(){



        if(!activeSessionId)

            return;





        updateMessages(

            activeSessionId,

            []

        );


    }












    return{


        sessions,


        activeSessionId,


        messages,


        isLoading,



        sendUserMessage,


        regenerateResponse,



        createNewChat,


        switchChat,


        deleteChat,


        renameChat,


        clearChat


    };


}