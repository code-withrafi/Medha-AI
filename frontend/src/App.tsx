import {
    useState
} from "react";


import Header from "./components/Header";

import Sidebar from "./components/Sidebar";

import ChatWindow from "./components/ChatWindow";

import InputBox from "./components/InputBox";


import { useChat } from "./hooks/useChat";









function App(){






    const {


        sessions,


        activeSessionId,


        messages,


        isLoading,



        sendUserMessage,


        regenerateResponse,



        createNewChat,


        switchChat,


        deleteChat,


        renameChat,


        clearChat



    } = useChat();









    const [

        sidebarOpen,

        setSidebarOpen

    ] = useState(false);












    function handleSelectChat(

        id:string

    ){


        switchChat(id);


        setSidebarOpen(false);


    }













    function handleNewChat(){


        createNewChat();


        setSidebarOpen(false);


    }













    return (




        <div


            className="

            h-screen

            flex

            overflow-hidden

            bg-[rgb(var(--bg-color))]

            text-[rgb(var(--text-color))]

            "

        >












            {/* =========================

                Sidebar

            ========================== */}




            <Sidebar




                sessions={sessions}



                activeSessionId={activeSessionId}



                onNewChat={handleNewChat}



                onSelect={handleSelectChat}



                onDelete={deleteChat}



                onRename={renameChat}



                open={sidebarOpen}



                onClose={()=>setSidebarOpen(false)}



            />













            {/* =========================

                Main Content

            ========================== */}





            <div


                className="

                flex-1

                flex

                flex-col

                min-w-0

                h-screen

                "

            >







                {/* Header */}



                <Header



                    onClearChat={clearChat}



                    onMenuClick={()=>setSidebarOpen(true)}



                />














                {/* Conversation Area */}



                <ChatWindow



                    messages={messages}



                    isLoading={isLoading}



                    onSuggestionClick={sendUserMessage}



                    onRegenerate={regenerateResponse}



                />














                {/* Input */}



                <InputBox



                    onSend={sendUserMessage}



                    disabled={isLoading}



                />









            </div>








        </div>




    );


}







export default App;