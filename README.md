# School AI Chatbot

An AI-powered chatbot for **Adarsh Shiksha Niketan Bhelahi** that answers school-related questions using Retrieval-Augmented Generation (RAG).

## Features

- AI-powered question answering
- Retrieval-Augmented Generation (RAG)
- School information retrieval using ChromaDB
- Local AI model using Ollama
- React-based chat interface
- Node.js and Express backend

## Tech Stack

| Technology | Purpose |
|---|---|
| React + Vite | Frontend |
| Node.js | Backend runtime |
| Express.js | API |
| ChromaDB | Vector database |
| Ollama | Local AI models |
| nomic-embed-text | Text embeddings |
| llama3.2:3b | Answer generation |

## Project Structure

```text
school-ai-chatbot/
├── client/       # React frontend
├── servers/      # Node.js backend
├── knowledge/    # School knowledge documents
├── vector_db/    # Local vector database (not uploaded)
├── .gitignore
└── README.md
```

## Prerequisites

- Node.js
- npm
- Docker Desktop
- Ollama
- Required Ollama models:
  - llama3.2:3b
  - nomic-embed-text

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/sd8529699-a11y/school-ai-chatbot.git
cd school-ai-chatbot
```

### 2. Install frontend dependencies

```bash
cd client
npm install
```

### 3. Install backend dependencies

Open another terminal:

```bash
cd servers
npm install
```

### 4. Start Ollama and Docker

Make sure Ollama is running and ChromaDB is available through Docker.

### 5. Configure environment variables

Create a `.env` file inside the `servers` folder and add the configuration required by the backend.

### 6. Run the backend

```bash
cd servers
npm run dev
```

### 7. Run the frontend

In another terminal:

```bash
cd client
npm run dev
```

Open the local URL displayed by Vite, usually `http://localhost:5173`.

## Project Status

The project is under development.

## Author

GitHub: [sd8529699-a11y](https://github.com/sd8529699-a11y)
