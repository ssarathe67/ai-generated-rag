# RAG Chat - AI-Powered Document Assistant

A modern, mobile-friendly web application that allows you to upload documents and chat with an AI about their contents using Retrieval Augmented Generation (RAG).

## 🌟 Features

- **Document Management**: Upload text documents and store them with vector embeddings
- **Intelligent Chat**: Ask questions about your documents and get AI-powered answers with source citations
- **Mobile-Friendly UI**: Beautiful, responsive design that works perfectly on desktop, tablet, and mobile
- **Document References**: Chat responses include relevant source snippets from your documents
- **Real-time Updates**: Live chat interface with streaming responses
- **Multi-Document Support**: Upload and manage multiple documents simultaneously

## 🏗️ Project Structure

```
rag/
├── backend/                 # Python FastAPI backend
│   ├── main.py             # FastAPI application
│   ├── rag_engine.py       # RAG logic & vector store
│   ├── requirements.txt    # Python dependencies
│   ├── Dockerfile          # Backend container
│   └── .env.example        # Environment variables template
├── frontend/               # React web application
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── store.js        # Zustand state management
│   │   ├── App.jsx         # Main app component
│   │   └── index.css       # Tailwind styles
│   ├── package.json        # Node dependencies
│   ├── vite.config.js      # Vite config
│   ├── tailwind.config.js  # Tailwind CSS config
│   ├── Dockerfile          # Frontend container
│   └── .env.example        # Environment variables template
├── docker-compose.yml      # Docker Compose setup
└── README.md               # This file
```

## 🚀 Quick Start

### 🌐 Option 1: GitHub Codespaces (Recommended - No Setup!)

Click the button below to open in Codespaces:

[![Open in GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://codespaces.new/your-username/rag?quickstart=1)

Or manually:
1. Click "Code" → "Codespaces" → "Create codespace on main"
2. Wait for automatic setup (about 2-3 minutes)
3. In integrated terminal:
   ```bash
   cd backend && python -m uvicorn main:app --reload --host 0.0.0.0
   ```
4. In another terminal:
   ```bash
   cd frontend && npm run dev:codespaces
   ```
5. Click the forwarded port link for port 5173

**See [CODESPACES.md](CODESPACES.md) for detailed Codespaces instructions!**

### 🐳 Option 2: Docker (Recommended - Local)

### 🐳 Option 2: Docker (Recommended - Local)

1. **Install Docker and Docker Compose** if not already installed

2. **Clone and navigate to the project**:
   ```bash
   cd rag
   ```

3. **Start the application**:
   ```bash
   docker-compose up --build
   ```

4. **Access the application**:
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:8000
   - API Docs: http://localhost:8000/docs

### 💻 Option 3: Manual Setup (Local)

#### Backend Setup

1. **Install Python 3.11+**

2. **Navigate to backend**:
   ```bash
   cd backend
   ```

3. **Create virtual environment**:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

4. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

5. **Create .env file** (copy from .env.example):
   ```bash
   cp .env.example .env
   ```

6. **Install Ollama** (for local LLM):
   - Download from https://ollama.ai
   - Start Ollama: `ollama serve`
   - Pull a model: `ollama pull mistral` (in another terminal)

7. **Start backend**:
   ```bash
   uvicorn main:app --reload --host 0.0.0.0 --port 8000
   ```

#### Frontend Setup

1. **Navigate to frontend**:
   ```bash
   cd frontend
   ```

2. **Install Node.js dependencies**:
   ```bash
   npm install
   ```

3. **Create .env file**:
   ```bash
   cp .env.example .env
   ```

4. **Start development server**:
   ```bash
   npm run dev
   ```

5. **Access the application**: http://localhost:5173

## 📖 Usage

### Uploading a Document

1. Click the **"➕ New Document"** button in the left sidebar
2. Enter a document title
3. Paste your document content in the text area
4. Click **"Upload"**

### Chatting with Your Document

1. Select a document from the sidebar
2. Type your question in the chat input
3. Press Enter or click the send button (➤)
4. The AI will respond with answers and source citations

### Managing Documents

- Click on a document to select it
- Click **"Delete"** to remove a document
- Use the **"Clear"** button to clear chat history

## 🔧 Configuration

### Backend Environment Variables (.env)

```env
# LLM Provider
LLM_PROVIDER=ollama              # Options: ollama, openai
OLLAMA_MODEL=mistral             # Model name
OLLAMA_BASE_URL=http://localhost:11434

# For OpenAI (alternative)
# LLM_PROVIDER=openai
# OPENAI_API_KEY=your_key_here

# RAG Configuration
CHUNK_SIZE=1000                  # Document chunk size
CHUNK_OVERLAP=200                # Overlap between chunks
RETRIEVAL_K=5                    # Number of relevant chunks to retrieve
```

### Frontend Environment Variables (.env)

```env
VITE_API_URL=http://localhost:8000
```

## 🤖 Supported LLM Providers

### Ollama (Local - Recommended for Privacy)
- Free and open-source
- Runs locally on your machine
- No API keys needed
- Models: mistral, llama2, neural-chat, etc.

### OpenAI (Cloud-Based)
- More advanced models (GPT-4, GPT-3.5)
- Requires API key
- Costs per token used

## 📱 Mobile Responsiveness

The application is fully responsive and optimized for:
- **Desktop**: Full sidebar + chat panel
- **Tablet**: Responsive layout with collapsible sidebar
- **Mobile**: Single column layout, optimized for touch

## 🛠️ API Endpoints

### Documents

- `POST /documents/upload` - Upload a new document
- `GET /documents` - List all documents
- `GET /documents/{doc_id}` - Get document details
- `DELETE /documents/{doc_id}` - Delete a document

### Chat

- `POST /chat` - Send a chat message
- `POST /chat/stream` - Stream chat response (for real-time updates)

## 🔒 Security Considerations

- Documents are stored locally in `./data/vectorstore`
- No data is sent to external servers (when using Ollama)
- CORS is enabled for localhost development
- Configure CORS properly before production deployment

## 🚀 Production Deployment

### With Docker

1. Build images:
   ```bash
   docker-compose build
   ```

2. Deploy with proper environment variables:
   ```bash
   docker-compose -f docker-compose.yml up -d
   ```

3. Configure:
   - Nginx/reverse proxy for SSL
   - Proper CORS settings
   - Database persistence
   - LLM provider credentials

### Manual Deployment

1. Use gunicorn for backend:
   ```bash
   pip install gunicorn
   gunicorn -w 4 -b 0.0.0.0:8000 main:app
   ```

2. Build frontend:
   ```bash
   npm run build
   ```

3. Serve with Nginx or similar

## 🐛 Troubleshooting

### Backend won't start
- Ensure Python 3.11+ is installed
- Check if port 8000 is available
- Verify all dependencies are installed

### Ollama connection error
- Ensure Ollama is running: `ollama serve`
- Check Ollama URL in .env matches your setup
- Download a model: `ollama pull mistral`

### Frontend won't load
- Ensure Node.js 18+ is installed
- Clear node_modules: `rm -rf node_modules && npm install`
- Check if port 5173 is available

### CORS errors
- Update CORS settings in `backend/main.py`
- Ensure frontend URL matches CORS origins

## 📚 Dependencies

### Backend
- **FastAPI**: Modern web framework
- **LangChain**: RAG and LLM orchestration
- **Chroma**: Vector database
- **Ollama**: Local LLM provider
- **Sentence-Transformers**: Embeddings

### Frontend
- **React 18**: UI framework
- **Zustand**: State management
- **Tailwind CSS**: Styling
- **Vite**: Build tool
- **Axios**: HTTP client

## 🎨 UI Components

- **Header**: Application title and info
- **DocumentPanel**: Document upload and management
- **ChatPanel**: Chat interface with message history
- **Responsive Design**: Mobile-first approach with Tailwind CSS

## 📝 License

MIT License - Feel free to use for personal or commercial projects

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📞 Support

For issues or questions, please open an issue on GitHub or check the documentation.

---

Happy chatting! 🚀
