import { useState } from "react";
import { Send } from "lucide-react";


interface InputBoxProps {

    onSend: (message: string) => void;

    disabled: boolean;

}




function InputBox({

    onSend,

    disabled

}: InputBoxProps) {



    const [input, setInput] = useState("");






    function handleSend() {


        const message = input.trim();




        if (!message || disabled) {

            return;

        }





        onSend(message);


        setInput("");

    }







    function handleKeyDown(

        event: React.KeyboardEvent<HTMLTextAreaElement>

    ) {



        if (

            event.key === "Enter" &&

            !event.shiftKey

        ) {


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
                p-3
                transition
                "

            >







                <textarea



                    value={input}



                    onChange={(e)=>

                        setInput(e.target.value)

                    }





                    onKeyDown={handleKeyDown}





                    placeholder="Ask Medha anything..."





                    rows={1}





                    className="
                    flex-1
                    resize-none
                    bg-transparent
                    outline-none
                    text-sm
                    sm:text-base
                    "

                />









                <button




                    onClick={handleSend}





                    disabled={

                        disabled ||

                        !input.trim()

                    }





                    className="
                    w-10
                    h-10
                    rounded-full
                    flex
                    items-center
                    justify-center
                    bg-[rgb(var(--text-color))]
                    text-[rgb(var(--bg-color))]
                    hover:opacity-80
                    disabled:opacity-40
                    transition
                    "

                >



                    <Send

                        size={18}

                    />




                </button>








            </div>







        </div>




    );

}





export default InputBox;