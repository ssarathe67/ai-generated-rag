# 🚀 Running in GitHub Codespaces

This RAG Chat application is fully configured to run in GitHub Codespaces with automatic setup and port forwarding.

## ✨ Quick Start in Codespaces

### Option 1: Automatic Setup (Recommended)

When you open this repository in Codespaces, the devcontainer will automatically:
- Install all dependencies (Python, Node.js, npm packages)
- Create necessary directories
- Set up environment files
- Configure port forwarding

**You can start coding immediately!**

### Option 2: Manual Setup in Codespaces

1. Open the repository in GitHub Codespaces:
   - Click "Code" → "Codespaces" → "Create codespace on main"

2. Wait for the container to initialize (it runs `post-create.sh` automatically)

3. Open the integrated terminal and start the services:

**Terminal 1 - Backend:**
```bash
cd backend
python -m uvicorn main:app --reload --host 0.0.0.0
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev:codespaces
```

## 🌐 Accessing Your Application

The devcontainer automatically forwards these ports:
- **Frontend**: `5173` - Open the forwarded link in your browser
- **Backend API**: `8000` - API documentation at `/docs`
- **Ollama** (optional): `11434` - Local LLM server

Codespaces will show notifications when ports are forwarded. Click the link to open in browser.

## 🔗 Automatic URL Configuration

The application automatically detects Codespaces environment and uses the correct forwarded URLs:
- Frontend automatically points to the correct Backend URL
- No manual configuration needed!

## 🛠️ Available Commands

### Backend
```bash
cd backend
python -m uvicorn main:app --reload              # Development with auto-reload
python -m uvicorn main:app --host 0.0.0.0       # Production-like setup
```

### Frontend
```bash
cd frontend
npm run dev:codespaces                           # Optimized for Codespaces
npm run dev                                      # Regular development
npm run build                                    # Production build
npm run preview                                  # Preview production build
```

## 📁 Project Structure in Codespaces

```
/workspaces/rag/
├── backend/
│   ├── main.py                    # FastAPI app
│   ├── rag_engine.py             # RAG logic
│   ├── codespaces_config.py      # Codespaces detection
│   ├── requirements.txt          # Python dependencies
│   └── data/                     # Vector store & logs
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── store.js              # State management
│   │   └── App.jsx               # Main app
│   ├── package.json
│   └── vite.config.js
└── .devcontainer/
    ├── devcontainer.json         # Container config
    └── post-create.sh            # Auto setup script
```

## 🐛 Troubleshooting in Codespaces

### Ports Not Forwarding

1. Check if services are actually running:
   ```bash
   # Terminal should show startup messages
   ```

2. Manually forward ports:
   - Click "Ports" tab in Codespaces
   - Add port 5173 (frontend) and 8000 (backend)

### "Cannot connect to Backend" Error

The application auto-detects URLs, but if you get connection errors:

1. Check backend is running on port 8000
2. Look at browser console (F12) for actual error
3. The port forwarding URL should appear in the output

### Dependencies Not Installed

Run manual installation:
```bash
# Backend
cd backend && pip install -r requirements.txt

# Frontend
cd frontend && npm install
```

### Module Not Found Errors

Clear cache and reinstall:
```bash
# Python
cd backend && pip install --force-reinstall -r requirements.txt

# Node
cd frontend && rm -rf node_modules package-lock.json && npm install
```

## 💡 Tips for Codespaces

### Using VS Code Features
- Press `Ctrl+~` to open terminal
- Press `Ctrl+Shift+D` for debugging
- Use the Extensions panel to add more tools

### Keeping Codespaces Running
- Your Codespace will stop after 30 minutes of inactivity
- Delete unused Codespaces to save quota
- You can configure auto-stop time in settings

### Updating Port Visibility
The forwarded URLs are automatically set to "Public" for easy sharing.

## 🚀 Deploying from Codespaces

Your code is in `/workspaces/rag/`. You can:

1. **Push to GitHub**: Git is pre-configured
   ```bash
   git add .
   git commit -m "Your message"
   git push origin main
   ```

2. **Deploy to production**: See main README.md for deployment options

## 🔑 Environment Variables in Codespaces

The application auto-configures most settings, but you can customize:

### Backend (`.env`)
```env
LLM_PROVIDER=ollama
OLLAMA_MODEL=mistral
CHUNK_SIZE=1000
CHUNK_OVERLAP=200
RETRIEVAL_K=5
```

### Frontend (`.env`)
```env
VITE_API_URL=http://localhost:8000
```

## 📚 LLM Setup in Codespaces

### Using Ollama Locally
Ollama can run in Codespaces on port 11434, but it's memory-intensive.

**To use Ollama:**
1. Install Ollama in container (optional, can take space)
2. Run: `ollama serve`
3. Pull a model: `ollama pull mistral`

### Alternative: Use OpenAI
Set environment variables in backend `.env`:
```env
LLM_PROVIDER=openai
OPENAI_API_KEY=your_key_here
```

## 🎓 Learning Resources

- [GitHub Codespaces Documentation](https://docs.github.com/en/codespaces)
- [Dev Containers Documentation](https://containers.dev/)
- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [React Documentation](https://react.dev/)

## ❓ FAQ

**Q: Can I use GUI debugger in Codespaces?**
A: Yes! VS Code debugger works natively. Set breakpoints and debug Python/JavaScript.

**Q: Will my data persist?**
A: Yes, files in `/workspaces` persist. Documents are stored in `backend/data/`.

**Q: How do I share my Codespace?**
A: The forwarded URLs are public by default. Share the link from the Ports tab.

**Q: Can I use real database instead of ChromaDB?**
A: Yes, modify `rag_engine.py` to use PostgreSQL, MongoDB, etc.

---

**Happy coding in Codespaces! 🎉**
