import {
    useEffect,
    useRef
} from "react";


import MessageBubble from "./MessageBubble";

import WelcomeScreen from "./WelcomeScreen";


import type { ChatMessage } from "../types/chat";









interface ChatWindowProps {


    messages: ChatMessage[];


    isLoading:boolean;



    onSuggestionClick:

    (

        message:string

    )=>void;




    onRegenerate:

    (

        id:string

    )=>void;



}









function ChatWindow({

    messages,

    isLoading,

    onSuggestionClick,

    onRegenerate


}:ChatWindowProps){





    const bottomRef = useRef<HTMLDivElement | null>(null);








    /*
        Scroll to latest message
    */


    function scrollToBottom(){



        bottomRef.current?.scrollIntoView({

            behavior:"smooth",

            block:"end"

        });



    }









    useEffect(()=>{



        scrollToBottom();



    },[messages,isLoading]);













    return (



        <main



            className="

            flex-1

            overflow-y-auto

            "

        >







            <div



                className="

                max-w-5xl

                w-full

                mx-auto

                min-h-full

                flex

                flex-col

                px-4

                py-6

                "

            >










                {/* ======================
                    Welcome Screen
                ======================= */}



                {

                    messages.length===0

                    ?



                    (

                        <WelcomeScreen



                            onSuggestionClick={

                                onSuggestionClick

                            }



                        />

                    )



                    :



                    (



                        <div



                            className="

                            flex

                            flex-col

                            gap-4

                            "

                        >




                            {

                                messages.map(

                                    message=>(



                                        <MessageBubble



                                            key={

                                                message.id

                                            }



                                            message={

                                                message

                                            }



                                            onRegenerate={

                                                onRegenerate

                                            }



                                        />


                                    )

                                )



                            }




                        </div>



                    )



                }















                {/* ======================
                    AI Thinking State
                ======================= */}



                {

                    isLoading && (




                        <div



                            className="

                            mt-4

                            flex

                            items-center

                            gap-3

                            px-4

                            py-3

                            opacity-70

                            "

                        >





                            <span



                                className="

                                text-sm

                                "

                            >

                                Medha is thinking

                            </span>









                            <div



                                className="

                                flex

                                gap-1

                                items-center

                                "

                            >



                                <span

                                    className="typing-dot"

                                />



                                <span

                                    className="typing-dot"

                                />



                                <span

                                    className="typing-dot"

                                />



                            </div>







                        </div>




                    )



                }














                {/* ======================
                    Scroll Target
                ======================= */}



                <div



                    ref={bottomRef}



                    className="

                    h-2

                    "

                />







            </div>








        </main>



    );



}







export default ChatWindow;