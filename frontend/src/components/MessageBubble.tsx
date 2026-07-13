import { Bot, CircleUserRound } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { ChatMessage } from "../types/chat";



interface MessageBubbleProps {

    message: ChatMessage;

}





function MessageBubble({

    message

}: MessageBubbleProps) {



    const isUser = message.role === "user";





    return (



        <div

            className={`
            w-full
            flex
            ${isUser ? "justify-end" : "justify-start"}
            px-4
            py-2
            `}

        >






            <div

                className={`
                flex
                gap-3
                max-w-[85%]
                sm:max-w-[75%]
                lg:max-w-[65%]

                ${isUser 
                    ? "flex-row-reverse" 
                    : "flex-row"}

                `}

            >







                {/* Avatar */}



                <div

                    className="
                    w-10
                    h-10
                    sm:w-11
                    sm:h-11
                    rounded-full
                    flex
                    items-center
                    justify-center
                    bg-[rgb(var(--card-color))]
                    shrink-0
                    transition
                    "

                >



                    {


                        isUser


                        ?


                        <CircleUserRound

                            size={24}

                            strokeWidth={1.8}

                        />



                        :



                        <Bot

                            size={24}

                            strokeWidth={1.8}

                        />


                    }





                </div>









                {/* Message Bubble */}




                <div

                    className="
                    rounded-2xl
                    px-4
                    py-3
                    bg-[rgb(var(--card-color))]

                    text-sm
                    sm:text-base

                    leading-relaxed

                    prose
                    prose-sm
                    max-w-none

                    transition
                    "

                >






                    {


                        message.isTyping


                        ?



                        <div

                            className="
                            flex
                            items-center
                            gap-1
                            h-5
                            "

                        >


                            <span className="typing-dot"></span>

                            <span className="typing-dot"></span>

                            <span className="typing-dot"></span>


                        </div>





                        :





                        <ReactMarkdown

                            remarkPlugins={[remarkGfm]}

                        >


                            {message.content}


                        </ReactMarkdown>



                    }





                </div>






            </div>






        </div>



    );


}





export default MessageBubble;