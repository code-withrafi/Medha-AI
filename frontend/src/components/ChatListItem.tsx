import {
    useEffect,
    useRef,
    useState
} from "react";


import {
    MoreVertical,
    Pencil,
    Trash2
} from "lucide-react";


import type { ChatSession } from "../types/chatSession";









interface Props {


    session: ChatSession;


    active:boolean;


    onSelect:()=>void;


    onDelete:()=>void;


    onRename:()=>void;


}









function ChatListItem({

    session,

    active,

    onSelect,

    onDelete,

    onRename


}:Props){





    const [

        menuOpen,

        setMenuOpen

    ] = useState(false);







    const menuRef = useRef<HTMLDivElement | null>(null);













    /*
        Close menu when clicking outside
    */


    useEffect(()=>{



        function handleOutsideClick(

            event:MouseEvent

        ){



            if(

                menuRef.current &&

                !menuRef.current.contains(

                    event.target as Node

                )

            ){


                setMenuOpen(false);


            }


        }







        document.addEventListener(

            "mousedown",

            handleOutsideClick

        );







        return()=>{


            document.removeEventListener(

                "mousedown",

                handleOutsideClick

            );


        };




    },[]);













    function handleRename(){


        setMenuOpen(false);


        onRename();


    }









    function handleDelete(){


        setMenuOpen(false);


        onDelete();


    }









    function toggleMenu(

        event:React.MouseEvent

    ){



        event.stopPropagation();





        setMenuOpen(

            previous=>!previous

        );



    }













    return (



        <div



            onClick={onSelect}



            className={`

            group

            relative

            cursor-pointer

            rounded-xl

            px-3

            py-3

            flex

            items-center

            justify-between


            transition-all

            duration-200



            ${

                active

                ?

                "bg-black/10 dark:bg-white/10"

                :

                "hover:bg-black/5 dark:hover:bg-white/5"

            }


            `}



        >










            {/* Chat Information */}



            <div


                className="

                flex-1

                min-w-0

                "

            >




                <p


                    className="

                    font-medium

                    text-sm

                    truncate

                    "

                >



                    {session.title}



                </p>








                <p


                    className="

                    text-xs

                    opacity-60

                    truncate

                    mt-1

                    "

                >



                    {

                        session.preview ||

                        "Empty chat"

                    }



                </p>





            </div>












            {/* Three Dot Menu */}



            <div



                ref={menuRef}



                className="

                relative

                ml-2

                "

            >







                <button



                    onClick={toggleMenu}



                    aria-label="Chat options"



                    className="


                    w-8

                    h-8


                    rounded-lg



                    flex


                    items-center


                    justify-center





                    opacity-0


                    group-hover:opacity-100


                    focus:opacity-100





                    hover:bg-black/10


                    dark:hover:bg-white/10





                    transition


                    "



                >



                    <MoreVertical

                        size={17}

                    />



                </button>













                {

                    menuOpen && (



                        <div



                            onClick={(event)=>{


                                event.stopPropagation();


                            }}



                            className="


                            absolute


                            right-0


                            top-10




                            w-40




                            rounded-xl




                            shadow-xl





                            border


                            border-black/10


                            dark:border-white/10





                            bg-[rgb(var(--card-color))]





                            p-1




                            z-100



                            "



                        >











                            {/* Rename Button */}



                            <button



                                onClick={handleRename}



                                aria-label="Rename chat"



                                className="



                                w-full



                                flex



                                items-center



                                gap-2





                                px-3



                                py-2





                                rounded-lg





                                text-sm





                                hover:bg-black/10



                                dark:hover:bg-white/10





                                transition



                                "



                            >



                                <Pencil size={15}/>



                                Rename



                            </button>















                            {/* Delete Button */}



                            <button



                                onClick={handleDelete}



                                aria-label="Delete chat"



                                className="



                                w-full



                                flex



                                items-center



                                gap-2





                                px-3



                                py-2





                                rounded-lg





                                text-sm





                                text-red-500





                                hover:bg-red-500/10





                                transition



                                "



                            >



                                <Trash2 size={15}/>



                                Delete



                            </button>











                        </div>



                    )

                }











            </div>









        </div>



    );



}







export default ChatListItem;