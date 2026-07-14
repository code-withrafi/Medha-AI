import {
    useEffect
} from "react";


import {
    AlertTriangle,
    X,
    Trash2
} from "lucide-react";







interface DeleteChatModalProps {


    isOpen:boolean;


    chatTitle:string;


    onConfirm:()=>void;


    onCancel:()=>void;



}









function DeleteChatModal({

    isOpen,

    chatTitle,

    onConfirm,

    onCancel


}:DeleteChatModalProps){







    /*
        Keyboard + Body Lock
    */


    useEffect(()=>{


        if(!isOpen)

            return;





        document.body.style.overflow="hidden";






        function handleKeyboard(

            event:KeyboardEvent

        ){



            if(event.key==="Escape"){


                onCancel();


            }



        }






        document.addEventListener(

            "keydown",

            handleKeyboard

        );






        return()=>{



            document.body.style.overflow="";




            document.removeEventListener(

                "keydown",

                handleKeyboard

            );



        };



    },[

        isOpen,

        onCancel

    ]);













    if(!isOpen)

        return null;












    return (



        <div


            onClick={onCancel}



            role="dialog"

            aria-modal="true"

            aria-labelledby="delete-title"

            aria-describedby="delete-description"




            className="

            fixed

            inset-0

            z-100


            flex

            items-center

            justify-center


            bg-black/50


            backdrop-blur-sm


            px-4


            animate-fadeIn

            "



        >










            {/* Modal */}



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



                animate-scaleIn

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



                            bg-red-500/10



                            text-red-500


                            "

                        >



                            <AlertTriangle

                                size={24}

                            />



                        </div>












                        <div>



                            <h3


                                id="delete-title"


                                className="

                                font-semibold

                                text-lg

                                "

                            >


                                Delete Chat?


                            </h3>







                            <p


                                id="delete-description"


                                className="

                                text-sm

                                opacity-60

                                "

                            >


                                This action cannot be undone.



                            </p>






                        </div>





                    </div>













                    {/* Close Button */}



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















                {/* Chat Preview */}



                <div



                    className="

                    mt-5


                    rounded-xl


                    px-4

                    py-3



                    bg-[rgb(var(--card-color))]



                    border

                    border-black/5

                    dark:border-white/5



                    "

                >





                    <p


                        className="

                        text-sm

                        truncate

                        "

                    >



                        "{chatTitle}"



                    </p>





                </div>













                {/* Buttons */}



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



                        onClick={onConfirm}



                        className="

                        px-4

                        py-2


                        rounded-xl


                        flex

                        items-center

                        gap-2



                        bg-red-500


                        text-white



                        hover:bg-red-600



                        active:scale-95



                        transition



                        "

                    >





                        <Trash2 size={17}/>




                        Delete




                    </button>









                </div>









            </div>







        </div>



    );



}







export default DeleteChatModal;