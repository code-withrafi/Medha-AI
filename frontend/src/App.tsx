import Header from "./components/Header";
import ChatWindow from "./components/ChatWindow";
import InputBox from "./components/InputBox";

import { useChat } from "./hooks/useChat";





function App() {



    const {

        messages,

        isLoading,

        sendUserMessage,

        clearChat,


    } = useChat();








    return (



        <div

            className="
            min-h-screen
            flex
            flex-col
            bg-[rgb(var(--bg-color))]
            text-[rgb(var(--text-color))]
            "

        >






            {/* Header */}



            <Header


                onClearChat={clearChat}


            />









            {/* Chat Area */}



            <ChatWindow


                messages={messages}


                isLoading={isLoading}


            />









            {/* Input Area */}



            <InputBox


                onSend={sendUserMessage}


                disabled={isLoading}


            />






        </div>



    );



}



export default App;