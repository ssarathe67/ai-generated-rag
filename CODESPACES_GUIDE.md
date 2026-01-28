# 🌟 RAG Chat - GitHub Codespaces Setup Guide

## What's Configured for Codespaces

Your RAG Chat application is fully optimized to run in GitHub Codespaces with:

✅ **Automatic devcontainer setup** - All dependencies pre-installed  
✅ **Auto port forwarding** - 5173 (frontend), 8000 (backend), 11434 (Ollama)  
✅ **Smart URL detection** - Automatically uses Codespaces forwarded URLs  
✅ **VS Code extensions** - Python, Node.js, Tailwind CSS, ESLint pre-configured  
✅ **One-click development** - No complex setup needed  

---

## 🚀 Getting Started in Codespaces

### Step 1: Create Your Codespace

1. Go to the GitHub repository
2. Click **"Code"** → **"Codespaces"** → **"Create codespace on main"**
3. Wait 2-3 minutes for the container to initialize

The devcontainer will automatically:
- Install Python 3.11
- Install Node.js 18
- Install all backend dependencies
- Install all frontend dependencies
- Set up environment files
- Create data directories

### Step 2: Start the Application

**In Terminal 1 - Backend:**
```bash
cd backend
python -m uvicorn main:app --reload --host 0.0.0.0
```

You should see:
```
✨ Setup complete!
🚀 RAG Engine initialized (GitHub Codespaces)
📍 Frontend URL: https://your-name-5173.preview.app.github.dev
📍 API URL: https://your-name-8000.preview.app.github.dev
```

**In Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev:codespaces
```

### Step 3: Access Your Application

1. Look at the **Ports** panel in Codespaces (bottom area)
2. Click the link next to port **5173** to open the frontend
3. The frontend automatically connects to the backend!

---

## 📱 Using Your Application

### Upload a Document
1. Click **"➕ New Document"** button
2. Enter a title (e.g., "Python Guide")
3. Paste your document text
4. Click **"Upload"**

### Chat with Your Document
1. Select a document from the sidebar
2. Type your question in the chat box
3. Press Enter to send
4. The AI responds with answers and sources!

---

## 🛠️ Available Commands

### Quick Start
```bash
# Setup everything (run once)
npm run setup:codespaces
```

### Backend Commands
```bash
# In backend/ directory
python -m uvicorn main:app --reload --host 0.0.0.0
# Development mode with auto-reload
```

### Frontend Commands
```bash
# In frontend/ directory
npm run dev:codespaces        # Optimized for Codespaces
npm run build                 # Production build
npm run preview               # Preview build
```

### Combined (from root)
```bash
npm run dev:codespaces        # Runs both backend & frontend
```

---

## 🌐 Understanding Port Forwarding

GitHub Codespaces automatically forwards ports:

| Port | Service | Public URL |
|------|---------|-----------|
| 5173 | Frontend (React) | `https://your-name-5173.preview.app.github.dev` |
| 8000 | Backend (FastAPI) | `https://your-name-8000.preview.app.github.dev` |
| 11434 | Ollama (LLM) | `https://your-name-11434.preview.app.github.dev` |

The application **automatically detects** these URLs and configures itself!

---

## 🔧 Troubleshooting

### Port 5173 not showing in Ports panel?

1. Make sure `npm run dev:codespaces` is running
2. Check for errors in the terminal
3. Manually add port:
   - Click **"+" button** in Ports panel
   - Enter `5173`

### Can't connect to backend?

The app auto-configures, but if it fails:

1. Check backend is running (Terminal 1 should show no errors)
2. Open browser console (F12) to see actual error
3. Manually update if needed

### Getting "Module not found" error?

Clear cache and reinstall:

**For Python:**
```bash
cd backend
pip install --force-reinstall -r requirements.txt
```

**For Node:**
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
```

### Frontend showing blank page?

1. Try refreshing the page (Ctrl+R)
2. Check browser console for errors (F12)
3. Verify backend is running

### Backend showing import errors?

Reinstall dependencies:
```bash
cd backend
pip install -r requirements.txt --no-cache-dir
```

---

## 💾 Saving Your Work

Your code is in `/workspaces/rag/`. Files automatically persist.

**Push to GitHub:**
```bash
git add .
git commit -m "Update RAG chat"
git push origin main
```

---

## 🎓 Development Tips

### Using VS Code Debugger

**For Python:**
1. Click Run & Debug (Ctrl+Shift+D)
2. Select "Python"
3. Set breakpoints and debug

**For Node/React:**
1. Add VS Code extension: "Debugger for Chrome"
2. Set breakpoints in code
3. Run with debugger

### Using VS Code Extensions

Already installed:
- Python (linting, formatting, debugging)
- Pylance (Python type checking)
- Prettier (code formatting)
- ESLint (JavaScript linting)
- Tailwind CSS (IntelliSense)

Install more from VS Code Extensions panel!

### Editing Files

The full VS Code editor is available in Codespaces:
- Edit any file
- Use Git integration
- Terminal access
- Extensions marketplace

---

## 🚀 Performance Tips

### Optimize Codespaces Specs

For better performance:
1. Go to **Codespaces Settings**
2. Choose **4 cores or more**
3. Increase **storage to 64GB** (if available)

### Monitor Resources

```bash
# In terminal
htop              # View CPU/memory usage
df -h             # Disk usage
```

---

## 📚 File Structure in Codespaces

```
/workspaces/rag/
├── .devcontainer/
│   ├── devcontainer.json       # Container configuration
│   └── post-create.sh          # Auto-run setup script
├── backend/
│   ├── main.py                 # FastAPI application
│   ├── rag_engine.py           # RAG logic
│   ├── codespaces_config.py    # Codespaces detection
│   ├── requirements.txt        # Python dependencies
│   └── data/                   # Vector store & data
├── frontend/
│   ├── src/
│   │   ├── components/         # React components
│   │   ├── store.js           # Zustand state
│   │   └── App.jsx            # Main component
│   ├── package.json           # npm dependencies
│   └── vite.config.js         # Build config
├── .gitignore
├── docker-compose.yml         # For non-Codespaces Docker
├── package.json               # Root scripts
└── CODESPACES.md             # This file
```

---

## 🔑 Environment Variables

The app auto-detects Codespaces, but you can customize:

### Backend (.env)
```env
LLM_PROVIDER=ollama              # Use local or OpenAI
OLLAMA_MODEL=mistral             # Model choice
CHUNK_SIZE=1000                  # Document chunk size
CHUNK_OVERLAP=200                # Chunk overlap
RETRIEVAL_K=5                    # Results to retrieve
```

### Frontend (.env)
```env
VITE_API_URL=auto-detected       # Auto-configures!
```

---

## 🐛 How Codespaces Auto-Detection Works

1. **Backend** (`backend/codespaces_config.py`):
   - Detects `CODESPACES` environment variable
   - Builds URL from `CODESPACE_NAME`
   - Configures CORS with forwarded URLs

2. **Frontend** (`frontend/src/store.js`):
   - Checks if `window.location.hostname` contains `github.dev`
   - Extracts codespace name from hostname
   - Auto-builds API URL

**You don't need to do anything - it's automatic!**

---

## ❓ Common Questions

**Q: Can I use database instead of ChromaDB?**
A: Yes! Modify `backend/rag_engine.py` to use PostgreSQL, MongoDB, etc.

**Q: How long does Codespace stay active?**
A: 30 minutes of inactivity, then it suspends. Reopen to resume.

**Q: Can I delete my Codespace?**
A: Yes, but your code will be lost if not pushed to GitHub.

**Q: Can multiple people use same Codespace?**
A: No, each Codespace is per-user. But you can share ports via public URL.

**Q: What if I want to use different LLM?**
A: Update `.env`:
```env
LLM_PROVIDER=openai
OPENAI_API_KEY=your_key_here
```

**Q: Can I install more tools?**
A: Yes, the Codespace is a full Linux container:
```bash
apt-get update
apt-get install your-tool
```

---

## 🎉 You're All Set!

Your RAG Chat application is ready in GitHub Codespaces!

**Next Steps:**
1. ✅ Start backend and frontend
2. ✅ Upload a document
3. ✅ Chat with AI about it
4. ✅ Push to GitHub
5. ✅ Share with others!

**Need Help?**
- Check the main [README.md](README.md)
- Review FastAPI docs at `/docs` endpoint
- Check browser console (F12) for errors

---

**Happy coding in Codespaces! 🚀**
