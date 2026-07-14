import {
    useState
} from "react";


import {
    Plus,
    MessageSquare,
    X
} from "lucide-react";


import ChatListItem from "./ChatListItem";

import DeleteChatModal from "./DeleteChatModal";

import RenameChatModal from "./RenameChatModal";


import type { ChatSession } from "../types/chatSession";









interface SidebarProps {


    sessions:ChatSession[];


    activeSessionId:string;


    onNewChat:()=>void;


    onSelect:(id:string)=>void;


    onDelete:(id:string)=>void;


    onRename:(

        id:string,

        title:string

    )=>void;


    open:boolean;


    onClose:()=>void;


}









function Sidebar({

    sessions,

    activeSessionId,

    onNewChat,

    onSelect,

    onDelete,

    onRename,

    open,

    onClose


}:SidebarProps){





    const [

        deleteTarget,

        setDeleteTarget

    ] = useState<ChatSession | null>(null);







    const [

        renameTarget,

        setRenameTarget

    ] = useState<ChatSession | null>(null);











    /*
        DELETE HANDLERS
    */


    function requestDelete(

        session:ChatSession

    ){


        setDeleteTarget(session);


    }









    function confirmDelete(){


        if(!deleteTarget)

            return;




        onDelete(

            deleteTarget.id

        );





        setDeleteTarget(null);


    }













    /*
        RENAME HANDLERS
    */


    function requestRename(

        session:ChatSession

    ){


        setRenameTarget(session);


    }









    function confirmRename(

        newTitle:string

    ){


        if(!renameTarget)

            return;





        onRename(

            renameTarget.id,

            newTitle

        );





        setRenameTarget(null);


    }













    return (



        <>









            {/* Mobile Overlay */}



            {

                open && (



                    <div


                        onClick={onClose}


                        className="

                        fixed

                        inset-0

                        bg-black/40

                        z-40

                        md:hidden

                        "

                    />



                )

            }














            {/* Sidebar */}



            <aside



                className={`


                fixed

                md:static


                z-50


                top-0

                left-0


                h-screen


                w-72


                flex

                flex-col



                bg-[rgb(var(--card-color))]


                border-r

                border-black/10

                dark:border-white/10



                p-4



                transform


                transition-transform

                duration-300





                ${

                    open

                    ?

                    "translate-x-0"

                    :

                    "-translate-x-full md:translate-x-0"


                }



                `}



            >











                {/* Mobile Close */}



                <div


                    className="

                    flex

                    justify-end

                    md:hidden

                    mb-2

                    "

                >




                    <button



                        onClick={onClose}



                        aria-label="Close sidebar"



                        className="

                        w-9

                        h-9

                        rounded-lg

                        flex

                        items-center

                        justify-center


                        hover:bg-black/10

                        dark:hover:bg-white/10

                        "

                    >



                        <X size={20}/>



                    </button>




                </div>













                {/* Sidebar Header */}



                <div


                    className="

                    flex

                    items-center

                    gap-2

                    mb-5

                    px-2

                    "

                >




                    <MessageSquare size={22}/>






                    <h2


                        className="

                        font-semibold

                        text-lg

                        "

                    >



                        Chats



                    </h2>




                </div>













                {/* New Chat Button */}



                <button



                    onClick={()=>{


                        onNewChat();


                        onClose();


                    }}



                    className="


                    w-full


                    flex


                    items-center


                    justify-center


                    gap-2



                    rounded-xl


                    py-3


                    mb-5




                    bg-[rgb(var(--text-color))]


                    text-[rgb(var(--bg-color))]



                    hover:opacity-80


                    active:scale-95



                    transition


                    "



                >



                    <Plus size={18}/>


                    New Chat



                </button>












                {/* Chat List */}



                <div


                    className="


                    flex-1


                    overflow-y-auto


                    space-y-2


                    pr-1


                    "

                >







                    {

                        sessions.length === 0 ? (



                            <p


                                className="


                                text-sm


                                opacity-60


                                text-center


                                mt-10


                                "

                            >


                                No conversations yet



                            </p>



                        )



                        :



                        sessions.map(session=>(




                            <ChatListItem



                                key={session.id}



                                session={session}



                                active={

                                    activeSessionId === session.id

                                }




                                onSelect={()=>{


                                    onSelect(

                                        session.id

                                    );


                                    onClose();


                                }}






                                onDelete={()=>{


                                    requestDelete(

                                        session

                                    );


                                }}






                                onRename={()=>{


                                    requestRename(

                                        session

                                    );


                                }}




                            />



                        ))



                    }






                </div>









            </aside>













            {/* DELETE MODAL */}



            <DeleteChatModal



                isOpen={

                    deleteTarget !== null

                }



                chatTitle={

                    deleteTarget?.title ?? ""

                }



                onConfirm={confirmDelete}



                onCancel={()=>{


                    setDeleteTarget(null);


                }}



            />














            {/* RENAME MODAL */}



            <RenameChatModal



                isOpen={

                    renameTarget !== null

                }



                currentTitle={

                    renameTarget?.title ?? ""

                }



                onSave={confirmRename}



                onCancel={()=>{


                    setRenameTarget(null);


                }}



            />








        </>


    );


}







export default Sidebar;