import type { ChatMessage } from "./chat";





export interface ChatSession {


    // Unique identifier
    id: string;





    // Conversation title displayed in sidebar
    title: string;





    // Messages inside this conversation
    messages: ChatMessage[];





    // Session creation timestamp
    createdAt: number;





    // Last updated timestamp
    updatedAt: number;





    // Short preview shown in sidebar
    preview?: string;





    // Optional AI model information
    // Useful for future multi-model support
    model?: string;





    // Allows users to pin important conversations
    pinned?: boolean;





    // Archive support for future implementation
    archived?: boolean;



}