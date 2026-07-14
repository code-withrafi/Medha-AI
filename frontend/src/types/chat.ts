export type MessageRole = "user" | "assistant";





export interface ChatMessage {


    id: string;



    role: MessageRole;



    content: string;



    timestamp: number;





    // Typing animation state
    isTyping?: boolean;





    // Links AI response to the user message that created it
    parentMessageId?: string;





    // Session reference
    sessionId?: string;





    // Used for regenerate response feature
    regeneratedFrom?: string;



}