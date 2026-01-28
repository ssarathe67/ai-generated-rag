# RAG Chat Application - Quick Start Guide

## Installation

### Option 1: Using Docker (Easiest)
```bash
docker-compose up --build
```

### Option 2: Manual Setup
Run the setup script:
- **Windows**: `setup.bat`
- **Linux/Mac**: `chmod +x setup.sh && ./setup.sh`

## Prerequisites for Manual Setup

- Python 3.11+
- Node.js 18+
- npm or yarn
- Ollama (for local LLM)

## Starting the Application

### With Docker
```bash
docker-compose up
```

### Manual Setup (3 terminals)

**Terminal 1 - Ollama (Local LLM)**
```bash
ollama serve
# In another terminal of Ollama: ollama pull mistral
```

**Terminal 2 - Backend**
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
python -m uvicorn main:app --reload
```

**Terminal 3 - Frontend**
```bash
cd frontend
npm install
npm run dev
```

## Access Points

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs

## First Steps

1. Open http://localhost:5173
2. Click "➕ New Document" and upload a document
3. Select the document from the sidebar
4. Ask a question in the chat!

## Troubleshooting

- **Ollama not connecting**: Make sure `ollama serve` is running
- **Port conflicts**: Change ports in docker-compose.yml or vite.config.js
- **Module not found**: Run `npm install` in frontend and `pip install -r requirements.txt` in backend

## Environment Variables

See `.env.example` files in both backend and frontend folders for configuration options.
