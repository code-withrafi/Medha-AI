import { useEffect, useRef } from "react";

import MessageBubble from "./MessageBubble";
import WelcomeScreen from "./WelcomeScreen";

import type { ChatMessage } from "../types/chat";





interface ChatWindowProps {


    messages: ChatMessage[];

    isLoading: boolean;


}








function ChatWindow({

    messages,

    isLoading


}: ChatWindowProps) {




    const bottomRef = useRef<HTMLDivElement | null>(null);







    useEffect(() => {


        bottomRef.current?.scrollIntoView({


            behavior: "smooth"


        });


    }, [messages, isLoading]);









    return (




        <main


            className="
            flex-1
            overflow-y-auto
            py-4
            "

        >






            <div


                className="
                max-w-5xl
                mx-auto
                w-full
                h-full
                flex
                flex-col
                "

            >








                {

                    messages.length === 0 ? (


                        <WelcomeScreen />


                    ) : (



                        messages.map((message) => (



                            <MessageBubble



                                key={message.id}



                                message={message}



                            />



                        ))



                    )

                }









                {

                    isLoading && (




                        <div


                            className="
                            px-4
                            py-3
                            opacity-70
                            flex
                            items-center
                            gap-2
                            "

                        >





                            <span>


                                Medha is thinking


                            </span>







                            <div


                                className="
                                flex
                                gap-1
                                "

                            >



                                <span className="typing-dot"></span>

                                <span className="typing-dot"></span>

                                <span className="typing-dot"></span>



                            </div>






                        </div>




                    )



                }








                <div ref={bottomRef} />








            </div>








        </main>





    );


}







export default ChatWindow;