import {
    useRef,
    useState
} from "react";


import {
    Send
} from "lucide-react";









interface InputBoxProps {


    onSend:(

        message:string

    )=>void;



    disabled:boolean;


}









function InputBox({

    onSend,

    disabled


}:InputBoxProps){





    const [

        input,

        setInput

    ] = useState("");







    const textareaRef =

    useRef<HTMLTextAreaElement | null>(null);









    const MAX_HEIGHT = 180;












    /*
        Auto resize textarea
    */


    function adjustHeight(){



        const textarea = textareaRef.current;



        if(!textarea)

            return;





        textarea.style.height="auto";





        textarea.style.height =

            Math.min(

                textarea.scrollHeight,

                MAX_HEIGHT

            )

            +

            "px";



    }












    function handleChange(

        event:React.ChangeEvent<HTMLTextAreaElement>

    ){



        setInput(

            event.target.value

        );





        requestAnimationFrame(

            adjustHeight

        );



    }













    function clearInput(){



        setInput("");





        if(textareaRef.current){



            textareaRef.current.style.height="auto";



        }



    }












    function handleSend(){





        const message =

        input.trim();







        if(

            !message ||

            disabled

        )

            return;








        onSend(message);






        clearInput();





    }













    function handleKeyDown(

        event:React.KeyboardEvent<HTMLTextAreaElement>

    ){





        if(

            event.key==="Enter"

            &&

            !event.shiftKey

        ){



            event.preventDefault();





            handleSend();



        }



    }













    return (



        <div



            className="

            w-full

            px-4

            py-4

            "

        >







            <div



                className="

                max-w-5xl

                mx-auto


                flex

                items-end

                gap-3



                bg-[rgb(var(--card-color))]



                rounded-2xl



                border

                border-black/5

                dark:border-white/10



                p-3



                shadow-sm



                transition



                "

            >










                {/* Text Input */}



                <textarea



                    ref={textareaRef}



                    value={input}



                    onChange={handleChange}



                    onKeyDown={handleKeyDown}



                    disabled={disabled}



                    placeholder="Ask Medha anything..."



                    rows={1}



                    className="



                    flex-1



                    resize-none



                    bg-transparent



                    outline-none



                    text-sm



                    sm:text-base



                    leading-relaxed



                    max-h-44



                    overflow-y-auto



                    placeholder:opacity-50



                    disabled:opacity-50



                    "



                />












                {/* Send Button */}



                <button



                    onClick={handleSend}



                    disabled={

                        disabled ||

                        !input.trim()

                    }



                    aria-label="Send message"



                    className="



                    w-10



                    h-10



                    rounded-full



                    flex



                    items-center



                    justify-center




                    bg-[rgb(var(--text-color))]



                    text-[rgb(var(--bg-color))]




                    hover:scale-105



                    active:scale-95




                    disabled:opacity-40



                    disabled:hover:scale-100




                    transition




                    shrink-0



                    "



                >





                    <Send size={18}/>





                </button>








            </div>











            {/* Keyboard Hint */}



            <div



                className="

                max-w-5xl

                mx-auto

                mt-2

                text-xs

                opacity-50

                px-2

                "

            >



                Press Enter to send • Shift + Enter for new line



            </div>








        </div>



    );



}







export default InputBox;