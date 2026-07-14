# Medha AI

<p align="center">
  <img src="./frontend/public/icon.svg" width="120" />
</p>

<h3 align="center">
An AI-powered intelligent assistant built with React, FastAPI and Groq LLM.
</h3>


##  Overview

Medha AI is a modern AI assistant application designed to provide intelligent conversations, learning assistance, programming support, creativity help, and general problem-solving capabilities.

The project combines a modern frontend interface with a FastAPI backend powered by large language models.


##  Features

### AI Chat

- Intelligent conversational AI
- Context-aware conversations
- Markdown rendering
- Code syntax highlighting
- Copy messages and code blocks
- Regenerate AI responses


### Chat Management

- Create multiple conversations
- Rename chats
- Delete conversations
- Persistent chat history using local storage
- Automatic AI-powered chat titles


### User Interface

- Modern responsive design
- Light and Dark mode
- Smooth animations
- Mobile-friendly sidebar
- Custom Medha AI branding


##  Tech Stack


### Frontend

- React
- TypeScript
- Vite
- Tailwind CSS
- Axios
- Lucide React
- React Markdown


### Backend

- FastAPI
- Python
- Groq API
- Llama 3.3 70B Model


##  Project Structure

Medha-AI/
│
├── README.md
├── .gitignore
│
├── frontend/
│   ├── node_modules/
│   │  
│   ├── public/
│   │   ├── favicon.svg
│   │   └── icon.svg
│   │
│   ├── src/
│   │   ├──assets/
│   │   │  └── logo.png
│   │   │   
│   │   │
│   │   ├──components
│   │   │  ├── ChatListItem.tsx
│   │   │  ├── ChatWindow.tsx
│   │   │  ├── DeleteChatModal.tsx
│   │   │  ├── header.tsx
│   │   │  ├── InputBox.tsx
│   │   │  ├── MessageBubble.tsx
│   │   │  ├── RenameChatModal.tsx
│   │   │  ├── Sidebar.tsx
│   │   │  ├── ThemeToggle.tsx
│   │   │  └── WelcomeScreen.tsx
│   │   │
│   │   ├── hooks
│   │   │   ├── useChat.tsx
│   │   │   └── useTheme.tsx
│   │   │ 
│   │   ├── services
│   │   │   └── api.ts
│   │   │
│   │   ├── types
│   │   │   ├── chat.ts
│   │   │   └── chatSession.ts
│   │   │
│   │   ├── utils
│   │   │   └── generateTitle.ts
│   │   │
│   │   ├── App.css
│   │   ├── App.tsx
│   │   ├── index.css
│   │   └── main.tsx
│   │
│   ├── .gitignore
│   ├── eslint.config.js
│   ├── index.html
│   ├── package-lock.json
│   ├── tsconfig.app.json
│   ├── tsconfig.json
│   ├── tsconfig.node.json
│   └── vite.config.ts
│
└── backend/
    ├── _pycache_/
    ├── venv/
    │    ├── Lib
    │    ├── Scripts
    │    ├── .gitignore
    │    └── pyvenv.cfg
    │
    │
    ├── .env 
    ├── .gitignore
    ├── main.py
    └── requirements.txt
    

---

# 🖥️ Screenshots


## Light Mode

![Medha AI Light Mode](./screenshots/light-mode.png)


## Dark Mode

![Medha AI Dark Mode](./screenshots/dark-mode.png)



---

# 🧠 How It Works


Medha AI follows a modern client-server architecture where the frontend handles user interaction and the backend manages AI communication.


## Architecture

+----------------+
| User |
+----------------+
|
v
+----------------+
| React Frontend |
| TypeScript |
+----------------+
|
Axios
|
v
+----------------+
| FastAPI Server |
+----------------+
|
v
+----------------+
| Groq API |
| Llama 3.3 70B |
+----------------+
|
v
+----------------+
| AI Response |
+----------------+


## Frontend Responsibilities


The React frontend is responsible for:


- Building the user interface
- Managing chat sessions
- Handling light and dark themes
- Rendering Markdown responses
- Displaying syntax-highlighted code blocks
- Managing local chat history
- Sending API requests to the backend



## Backend Responsibilities


The FastAPI backend handles:


- REST API endpoints
- Communication with Groq AI services
- Prompt processing
- AI response generation
- Secure handling of API keys


---

---

# ⚙️ Installation


## 1. Clone Repository


```bash
git clone https://github.com/code-withrafi/Medha-AI.git

cd Medha-AI
```


---

# Frontend Setup


Navigate to the frontend folder:


```bash
cd frontend
```


Install dependencies:


```bash
npm install
```


Start development server:


```bash
npm run dev
```


Frontend will run at:


```
http://localhost:5173
```



---

# Backend Setup


Open another terminal window.


Navigate to the backend folder:


```bash
cd backend
```


Create Python virtual environment:


### Windows


```bash
python -m venv venv
```


Activate virtual environment:


```bash
venv\Scripts\activate
```


Install backend dependencies:


```bash
pip install -r requirements.txt
```


Create environment file:


```
backend/.env
```


Add your Groq API key:


```env
GROQ_API_KEY=your_groq_api_key_here
```


Start FastAPI server:


```bash
uvicorn main:app --reload
```


Backend will run at:


```
http://localhost:8000
```


---

# 🔐 Environment Variables


Medha AI uses environment variables to securely store external service credentials.



## Backend Environment


Create:


```
backend/.env
```


Add:


```env
GROQ_API_KEY=your_groq_api_key_here
```


Example:


```env
GROQ_API_KEY=gsk_xxxxxxxxxxxxxxxxx
```


⚠️ **Never commit `.env` files to GitHub.**


The repository `.gitignore` already excludes sensitive environment files.



---

# 🔌 API Documentation


Medha AI backend provides REST API endpoints using FastAPI.



## Chat Endpoint


### POST


```
/chat
```


## Request Example


```json
{
  "messages": [
    {
      "role": "user",
      "content": "Hello Medha"
    }
  ]
}
```


## Response Example


```json
{
  "reply": "Hello! How can I help you?"
}
```



## FastAPI Interactive Documentation


FastAPI automatically provides interactive API documentation.


Open:


```
http://localhost:8000/docs
```


You can test and explore API endpoints directly from the browser.


---

# 📄 License


This project is licensed under the MIT License.


You are free to:

- Use this project
- Modify the source code
- Distribute copies
- Use it for personal or commercial purposes


See the `LICENSE` file for more details.

---

# 👨‍💻 Developer Information


Medha AI was designed and developed by:


## Iftekhar Ibne Masud Rafi


Software Engineering Student  
Zhengzhou University, China


### Skills & Technologies

- Full-Stack Web Development
- Artificial Intelligence Applications
- React + TypeScript
- FastAPI Backend Development
- Large Language Model Integration
- UI/UX Design


### Project Role


**Developer & Designer**

Responsible for:

- System architecture design
- Frontend development
- Backend API development
- AI integration with Groq LLM
- User interface design
- Theme system implementation
- Chat management features



### Connect


GitHub:
https://github.com/code-withrafi


LinkedIn:
www.linkedin.com/in/iftekhar-ibne-masud-rafi-a27206357

