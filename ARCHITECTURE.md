🌐 GITHUB CODESPACES - ARCHITECTURE & FLOW
═════════════════════════════════════════════════════════════════════════════

┌─────────────────────────────────────────────────────────────────────────────┐
│                     GITHUB CODESPACES CONTAINER                             │
│  ┌──────────────────────────────────────────────────────────────────────┐   │
│  │ .devcontainer/devcontainer.json                                      │   │
│  │  ├─ Base Image: mcr.microsoft.com/devcontainers/universal            │   │
│  │  ├─ Features: Python 3.11, Node 18, GitHub CLI                       │   │
│  │  ├─ Extensions: Python, ESLint, Tailwind CSS, Prettier               │   │
│  │  ├─ Port Forwarding: 5173, 8000, 11434                              │   │
│  │  └─ Post-Create: .devcontainer/post-create.sh                       │   │
│  └──────────────────────────────────────────────────────────────────────┘   │
│                                                                              │
│  ┌──────────────────────────────────────────────────────────────────────┐   │
│  │ BACKEND (Python/FastAPI)                                             │   │
│  │ ┌────────────────────────────────────────────────────────────────┐   │   │
│  │ │ :8000 - uvicorn main:app --reload --host 0.0.0.0             │   │   │
│  │ │                                                                │   │   │
│  │ │  codespaces_config.py                                         │   │   │
│  │ │  └─> Detects: CODESPACES env var                             │   │   │
│  │ │  └─> Gets: CODESPACE_NAME                                    │   │   │
│  │ │  └─> Builds: https://name-8000.preview.app.github.dev       │   │   │
│  │ │  └─> Sets CORS: *.preview.app.github.dev                     │   │   │
│  │ │                                                                │   │   │
│  │ │  main.py                                                       │   │   │
│  │ │  ├─> Imports CodespacesConfig                                 │   │   │
│  │ │  ├─> Auto-configures CORS                                    │   │   │
│  │ │  └─> Prints environment info on startup                      │   │   │
│  │ │                                                                │   │   │
│  │ │  rag_engine.py                                                │   │   │
│  │ │  └─> Uses Ollama with forwarded URL                          │   │   │
│  │ │                                                                │   │   │
│  │ └────────────────────────────────────────────────────────────────┘   │   │
│  └──────────────────────────────────────────────────────────────────────┘   │
│                                                                              │
│  ┌──────────────────────────────────────────────────────────────────────┐   │
│  │ FRONTEND (React/Vite)                                                │   │
│  │ ┌────────────────────────────────────────────────────────────────┐   │   │
│  │ │ :5173 - npm run dev:codespaces                               │   │   │
│  │ │                                                                │   │   │
│  │ │  vite.config.js                                              │   │   │
│  │ │  └─> HMR config: wss://name-5173.preview.app.github.dev     │   │   │
│  │ │  └─> Protocol: WSS (WebSocket Secure)                       │   │   │
│  │ │  └─> Port: 443 (HTTPS)                                      │   │   │
│  │ │                                                                │   │   │
│  │ │  src/store.js                                                │   │   │
│  │ │  └─> getApiUrl()                                            │   │   │
│  │ │      ├─ Check: hostname.includes('github.dev')              │   │   │
│  │ │      ├─ Extract: codespace name                             │   │   │
│  │ │      └─ Return: https://name-8000.preview.app.github.dev   │   │   │
│  │ │                                                                │   │   │
│  │ │  Components:                                                  │   │   │
│  │ │  ├─ Header (title & info)                                   │   │   │
│  │ │  ├─ DocumentPanel (upload & manage)                         │   │   │
│  │ │  └─ ChatPanel (messages & input)                            │   │   │
│  │ │                                                                │   │   │
│  │ └────────────────────────────────────────────────────────────────┘   │   │
│  └──────────────────────────────────────────────────────────────────────┘   │
│                                                                              │
│  ┌──────────────────────────────────────────────────────────────────────┐   │
│  │ OLLAMA (Optional LLM)                                                │   │
│  │ :11434 - ollama serve                                               │   │
│  │  └─> Uses: mistral, llama2, or other models                        │   │
│  └──────────────────────────────────────────────────────────────────────┘   │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
                                   ⬇
        ╔════════════════════════════════════════════════════════════╗
        ║     GITHUB CODESPACES PORT FORWARDING LAYER                ║
        ╠════════════════════════════════════════════════════════════╣
        ║  Local Port  →  Forwarded HTTPS URL                        ║
        ║  5173        →  https://name-5173.preview.app.github.dev   ║
        ║  8000        →  https://name-8000.preview.app.github.dev   ║
        ║  11434       →  https://name-11434.preview.app.github.dev  ║
        ╚════════════════════════════════════════════════════════════╝
                                   ⬇
        ╔════════════════════════════════════════════════════════════╗
        ║     INTERNET (Public Access)                               ║
        ║  Users can access forwarded URLs from anywhere             ║
        ║  Share URLs for real-time collaboration!                   ║
        ╚════════════════════════════════════════════════════════════╝


🔄 DATA FLOW - USER INTERACTION
═════════════════════════════════════════════════════════════════════════════

1. USER OPENS FRONTEND
   ┌─────────────────────────────────────────┐
   │ https://name-5173.preview.app.github.dev │
   └────────────────┬────────────────────────┘
                    │
                    ▼
   ┌─────────────────────────────────────────┐
   │ Frontend loads & runs src/store.js       │
   │ getApiUrl() detects 'github.dev' domain │
   └────────────────┬────────────────────────┘
                    │
                    ▼
   ┌─────────────────────────────────────────┐
   │ Auto-builds API URL:                    │
   │ https://name-8000.preview.app.github.dev │
   └────────────────┬────────────────────────┘

2. USER UPLOADS DOCUMENT
   ┌─────────────────────────────────────────┐
   │ Frontend → POST /documents/upload        │
   │ to: https://name-8000.preview.app.github.dev
   └────────────────┬────────────────────────┘
                    │
                    ▼
   ┌─────────────────────────────────────────┐
   │ Backend receives request                 │
   │ CodespacesConfig detected                │
   │ CORS validation: *.preview.app.github.dev
   └────────────────┬────────────────────────┘
                    │
                    ▼
   ┌─────────────────────────────────────────┐
   │ RAG Engine:                              │
   │  ├─ Split document into chunks           │
   │  ├─ Create embeddings                    │
   │  └─ Store in ChromaDB                    │
   └────────────────┬────────────────────────┘
                    │
                    ▼
   ┌─────────────────────────────────────────┐
   │ Backend → Response with doc_id           │
   └────────────────┬────────────────────────┘
                    │
                    ▼
   ┌─────────────────────────────────────────┐
   │ Frontend receives & updates UI           │
   └─────────────────────────────────────────┘

3. USER ASKS QUESTION
   ┌─────────────────────────────────────────┐
   │ Frontend → POST /chat                    │
   │ Message: "What is in the document?"      │
   │ to: https://name-8000.preview.app.github.dev
   └────────────────┬────────────────────────┘
                    │
                    ▼
   ┌─────────────────────────────────────────┐
   │ Backend processes query:                 │
   │  ├─ Retrieve relevant chunks             │
   │  ├─ Build context                        │
   │  └─ Call Ollama (via forwarded URL)     │
   └────────────────┬────────────────────────┘
                    │
                    ▼
   ┌─────────────────────────────────────────┐
   │ Ollama generates answer                  │
   │ (local or via OpenAI API)                │
   └────────────────┬────────────────────────┘
                    │
                    ▼
   ┌─────────────────────────────────────────┐
   │ Backend → Response with answer & sources │
   └────────────────┬────────────────────────┘
                    │
                    ▼
   ┌─────────────────────────────────────────┐
   │ Frontend displays:                       │
   │  ├─ AI response                          │
   │  ├─ Source citations                     │
   │  └─ Confidence scores                    │
   └─────────────────────────────────────────┘


🎯 AUTO-DETECTION LOGIC
═════════════════════════════════════════════════════════════════════════════

BACKEND
┌─ CodespacesConfig.is_codespaces()
│  └─ Check: os.environ.get("CODESPACES")
│  └─ Check: os.environ.get("GITHUB_CODESPACES")
│
├─ CodespacesConfig.get_api_url()
│  └─ If Codespaces:
│     ├─ Get: CODESPACE_NAME = "your-name"
│     └─ Return: https://your-name-8000.preview.app.github.dev
│  └─ Else:
│     └─ Return: http://localhost:8000
│
├─ CodespacesConfig.get_cors_origins()
│  └─ If Codespaces:
│     ├─ Add: https://your-name-5173.preview.app.github.dev
│     ├─ Add: https://your-name-8000.preview.app.github.dev
│     └─ Add: fallback URLs
│  └─ Else:
│     └─ Add: localhost URLs
│
└─ CodespacesConfig.get_ollama_url()
   └─ If Codespaces:
      ├─ Get: CODESPACE_NAME = "your-name"
      └─ Return: https://your-name-11434.preview.app.github.dev
   └─ Else:
      └─ Return: http://localhost:11434

FRONTEND
┌─ getApiUrl() from store.js
│  └─ Check: window.location.hostname.includes('github.dev')
│  └─ If yes:
│     ├─ Extract: codespace name (split by '-')
│     └─ Return: https://name-8000.preview.app.github.dev
│  └─ Else:
│     └─ Return: import.meta.env.VITE_API_URL || 'http://localhost:8000'
│
└─ apiClient axios instance
   └─ Uses URL from getApiUrl()
   └─ All requests go to correct endpoint automatically


📊 ENVIRONMENT VARIABLES
═════════════════════════════════════════════════════════════════════════════

CODESPACES SET BY DEFAULT:
├─ CODESPACES=true
├─ CODESPACE_NAME="your-name"
└─ (others for internal use)

YOUR .env FILES (Auto-created):

backend/.env:
├─ LLM_PROVIDER=ollama (or openai)
├─ OLLAMA_MODEL=mistral
├─ CHUNK_SIZE=1000
├─ CHUNK_OVERLAP=200
└─ RETRIEVAL_K=5

frontend/.env:
└─ VITE_API_URL=          (empty - auto-detected!)


✅ STARTUP CHECKLIST
═════════════════════════════════════════════════════════════════════════════

1. ☑ Open repo in Codespaces
2. ☑ Wait for container initialization
3. ☑ Verify dependencies installed (npm, pip)
4. ☑ Terminal 1: cd backend && python -m uvicorn main:app --reload --host 0.0.0.0
5. ☑ Terminal 2: cd frontend && npm run dev:codespaces
6. ☑ Check Ports panel (should show 5173, 8000)
7. ☑ Click port 5173 link
8. ☑ App loads automatically connecting to backend
9. ☑ Ready to code! 🚀


═════════════════════════════════════════════════════════════════════════════
This architecture ensures zero manual configuration - everything works
automatically with GitHub Codespaces port forwarding and environment detection!
═════════════════════════════════════════════════════════════════════════════
