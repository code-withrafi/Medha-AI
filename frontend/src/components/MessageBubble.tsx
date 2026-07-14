import {
    useState
} from "react";


import {
    Bot,
    CircleUserRound,
    Copy,
    Check,
    RotateCcw
} from "lucide-react";


import ReactMarkdown from "react-markdown";


import remarkGfm from "remark-gfm";


import {
    Prism as SyntaxHighlighter
} from "react-syntax-highlighter";


import {
    vscDarkPlus
} from "react-syntax-highlighter/dist/esm/styles/prism";


import type {
    Components
} from "react-markdown";


import type {
    ChatMessage
} from "../types/chat";









interface MessageBubbleProps {


    message:ChatMessage;


    onRegenerate?:(

        id:string

    )=>void;


}









function MessageBubble({

    message,

    onRegenerate


}:MessageBubbleProps){





    const isUser =

    message.role==="user";







    const [

        copied,

        setCopied

    ] = useState(false);







    const [

        copiedCode,

        setCopiedCode

    ] = useState("");













    async function copyText(

        text:string

    ){



        try{


            await navigator.clipboard.writeText(

                text

            );




            setCopied(true);




            setTimeout(()=>{


                setCopied(false);


            },2000);



        }


        catch(error){



            console.error(

                "Copy failed",

                error

            );



        }



    }













    async function copyCode(

        code:string

    ){



        await copyText(code);



        setCopiedCode(code);




        setTimeout(()=>{


            setCopiedCode("");



        },2000);



    }














    function formatTime(

        timestamp:number

    ){



        return new Date(timestamp)

        .toLocaleTimeString(

            [],

            {


                hour:"2-digit",

                minute:"2-digit"


            }

        );



    }













    const markdownComponents:Components={




        code({

            className,

            children,

            ...props


        }){





            const match =

            /language-(\w+)/.exec(

                className || ""

            );







            const code = String(children)

            .replace(/\n$/,"");









            if(match){



                return (



                    <div


                        className="

                        relative

                        my-4

                        overflow-hidden

                        "

                    >







                        <div


                            className="

                            absolute

                            top-2

                            left-3

                            text-xs

                            opacity-60

                            "

                        >


                            {match[1]}



                        </div>









                        <button



                            onClick={()=>copyCode(code)}



                            aria-label="Copy code"



                            className="

                            absolute

                            right-2

                            top-2

                            z-10

                            flex

                            items-center

                            gap-1

                            text-xs

                            px-2

                            py-1

                            rounded-lg

                            bg-black/50

                            text-white

                            hover:bg-black/70

                            transition

                            "

                        >




                            {

                            copiedCode===code

                            ?

                            <>


                            <Check size={13}/>

                            Copied


                            </>


                            :


                            <>


                            <Copy size={13}/>

                            Copy


                            </>


                            }



                        </button>









                        <SyntaxHighlighter



                            language={match[1]}



                            style={vscDarkPlus}



                            customStyle={{


                                borderRadius:"14px",


                                padding:"20px",


                                paddingTop:"38px",


                                margin:"0"


                            }}



                        >



                            {code}



                        </SyntaxHighlighter>






                    </div>


                );



            }









            return (



                <code



                    className="

                    bg-black/10

                    dark:bg-white/10

                    px-1.5

                    py-0.5

                    rounded-md

                    text-sm

                    "

                    {...props}


                >



                    {children}



                </code>


            );



        }



    };












    return (



        <div



            className={`

            w-full

            flex

            px-4

            py-3

            message-animation



            ${

                isUser

                ?

                "justify-end"

                :

                "justify-start"

            }


            `}



        >







            <div



                className={`

                flex

                gap-3

                max-w-[95%]

                sm:max-w-[85%]

                lg:max-w-[75%]



                ${

                    isUser

                    ?

                    "flex-row-reverse"

                    :

                    "flex-row"

                }



                `}



            >









                {/* Avatar */}



                <div



                    className="

                    w-10

                    h-10

                    rounded-full

                    flex

                    items-center

                    justify-center


                    bg-[rgb(var(--card-color))]


                    shrink-0

                    "

                >



                    {

                        isUser

                        ?

                        <CircleUserRound size={24}/>

                        :

                        <Bot size={24}/>

                    }



                </div>













                {/* Message Content */}



                <div



                    className="

                    flex

                    flex-col

                    min-w-0

                    "

                >







                    <div



                        className={`


                        rounded-2xl

                        px-4

                        py-3


                        prose

                        prose-sm

                        max-w-none


                        leading-relaxed




                        ${

                            isUser

                            ?

                            "rounded-tr-sm"

                            :

                            "rounded-tl-sm"

                        }


                        `}



                    >







                        {

                            message.isTyping

                            ?



                            <div className="flex gap-1">


                                <span className="typing-dot"/>

                                <span className="typing-dot"/>

                                <span className="typing-dot"/>


                            </div>



                            :



                            <ReactMarkdown


                                remarkPlugins={[

                                    remarkGfm

                                ]}



                                components={

                                    markdownComponents

                                }



                            >


                                {message.content}



                            </ReactMarkdown>


                        }





                    </div>













                    {/* Actions */}



                    {

                    !message.isTyping && (



                        <div



                            className="

                            flex

                            items-center

                            gap-3

                            mt-2

                            text-xs

                            opacity-60

                            "

                        >







                            {


                            !isUser && onRegenerate && (



                                <button



                                    onClick={()=>


                                        onRegenerate(

                                            message.id

                                        )


                                    }



                                    className="

                                    flex

                                    items-center

                                    gap-1

                                    hover:opacity-100

                                    transition

                                    "



                                >



                                    <RotateCcw size={13}/>



                                    Regenerate



                                </button>



                            )



                            }









                            <button



                                onClick={()=>copyText(

                                    message.content

                                )}



                                className="

                                flex

                                items-center

                                gap-1

                                hover:opacity-100

                                transition

                                "



                            >




                                {

                                copied

                                ?


                                <>


                                <Check size={13}/>

                                Copied


                                </>



                                :



                                <>


                                <Copy size={13}/>

                                Copy


                                </>


                                }



                            </button>









                            <span>


                                {

                                    formatTime(

                                        message.timestamp

                                    )

                                }



                            </span>







                        </div>


                    )


                    }



                </div>








            </div>







        </div>



    );



}







export default MessageBubble;