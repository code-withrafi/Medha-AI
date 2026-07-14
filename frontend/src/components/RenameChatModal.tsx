import {
    useEffect,
    useRef,
    useState
} from "react";


import {
    X,
    Pencil
} from "lucide-react";









interface RenameChatModalProps {


    isOpen:boolean;


    currentTitle:string;


    onSave:(

        title:string

    )=>void;


    onCancel:()=>void;



}









function RenameChatModal({

    isOpen,

    currentTitle,

    onSave,

    onCancel


}:RenameChatModalProps){






    const [title,setTitle] = useState("");



    const inputRef = useRef<HTMLInputElement | null>(null);



    const focusedRef = useRef(false);









    /*
        Sync title when modal opens
    */

    useEffect(()=>{


        if(isOpen){


            setTitle(currentTitle);


            focusedRef.current=false;


        }



    },[isOpen,currentTitle]);












    /*
        Auto focus input
    */

    useEffect(()=>{


        if(

            isOpen &&

            !focusedRef.current

        ){



            const timer=setTimeout(()=>{


                inputRef.current?.focus();


                inputRef.current?.select();



                focusedRef.current=true;



            },100);




            return()=>clearTimeout(timer);



        }



    },[isOpen]);












    /*
        Keyboard shortcuts
    */


    useEffect(()=>{


        function handleEscape(

            event:KeyboardEvent

        ){


            if(

                event.key==="Escape"

            ){


                onCancel();


            }


        }






        if(isOpen){


            document.addEventListener(

                "keydown",

                handleEscape

            );


        }






        return()=>{


            document.removeEventListener(

                "keydown",

                handleEscape

            );


        };



    },[isOpen,onCancel]);













    function handleSave(){



        const trimmed = title.trim();





        if(!trimmed)

            return;





        onSave(trimmed);



    }













    function handleKeyDown(

        event:React.KeyboardEvent<HTMLInputElement>

    ){



        if(

            event.key==="Enter"

        ){


            event.preventDefault();


            handleSave();


        }



    }













    if(!isOpen)

        return null;













    return (




        <div



            role="dialog"



            aria-modal="true"



            className="

            fixed

            inset-0

            z-[100]

            flex

            items-center

            justify-center

            bg-black/50

            backdrop-blur-sm

            px-4

            animate-fadeIn

            "



            onClick={onCancel}



        >







            <div



                onClick={(event)=>{


                    event.stopPropagation();


                }}




                className="

                w-full

                max-w-md


                rounded-2xl


                bg-[rgb(var(--bg-color))]


                border

                border-black/10

                dark:border-white/10


                shadow-2xl


                p-6


                animate-fadeIn


                "



            >







                {/* Header */}



                <div


                    className="

                    flex

                    items-start

                    justify-between

                    gap-4

                    "

                >





                    <div


                        className="

                        flex

                        items-center

                        gap-3

                        "

                    >






                        <div


                            className="

                            w-11

                            h-11

                            rounded-full

                            flex

                            items-center

                            justify-center


                            bg-blue-500/10


                            text-blue-500


                            "

                        >


                            <Pencil size={21}/>



                        </div>









                        <div>


                            <h3


                                className="

                                font-semibold

                                text-lg

                                "

                            >

                                Rename Chat


                            </h3>






                            <p


                                className="

                                text-sm

                                opacity-60

                                "

                            >

                                Give this conversation a new name


                            </p>



                        </div>






                    </div>









                    <button


                        onClick={onCancel}



                        aria-label="Close"



                        className="

                        w-8

                        h-8


                        rounded-lg


                        flex

                        items-center

                        justify-center



                        opacity-60


                        hover:opacity-100


                        hover:bg-black/10


                        dark:hover:bg-white/10


                        transition


                        "

                    >



                        <X size={20}/>



                    </button>







                </div>















                {/* Rename Input */}



                <input



                    ref={inputRef}



                    value={title}



                    onChange={(event)=>{


                        setTitle(

                            event.target.value

                        );


                    }}




                    onKeyDown={handleKeyDown}



                    maxLength={60}



                    className="

                    mt-6

                    w-full


                    px-4

                    py-3


                    rounded-xl



                    bg-[rgb(var(--card-color))]



                    outline-none



                    border

                    border-black/10

                    dark:border-white/10



                    focus:ring-2

                    focus:ring-blue-500/40



                    text-sm



                    "

                    placeholder="Conversation title"



                />













                {/* Action Buttons */}



                <div


                    className="

                    mt-6


                    flex

                    justify-end


                    gap-3


                    "

                >






                    <button



                        onClick={onCancel}



                        className="

                        px-4

                        py-2


                        rounded-xl


                        bg-[rgb(var(--card-color))]


                        hover:opacity-80


                        active:scale-95


                        transition


                        "

                    >



                        Cancel



                    </button>












                    <button



                        onClick={handleSave}



                        disabled={!title.trim()}



                        className="

                        px-4

                        py-2


                        rounded-xl


                        bg-blue-500


                        text-white


                        hover:bg-blue-600


                        disabled:opacity-40


                        active:scale-95


                        transition


                        "

                    >



                        Save



                    </button>








                </div>









            </div>







        </div>




    );


}







export default RenameChatModal;