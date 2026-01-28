#!/bin/bash

echo "🚀 Setting up RAG Chat for GitHub Codespaces..."

# Backend setup
echo "📦 Installing backend dependencies..."
cd /workspaces/rag/backend
pip install -q -r requirements.txt
echo "✅ Backend dependencies installed"

# Frontend setup
echo "📦 Installing frontend dependencies..."
cd /workspaces/rag/frontend
npm install -q
echo "✅ Frontend dependencies installed"

# Create necessary directories
mkdir -p /workspaces/rag/backend/data/vectorstore
mkdir -p /workspaces/rag/backend/data/logs

# Copy env files if they don't exist
if [ ! -f /workspaces/rag/backend/.env ]; then
  cp /workspaces/rag/backend/.env.example /workspaces/rag/backend/.env
  echo "✅ Backend .env created"
fi

if [ ! -f /workspaces/rag/frontend/.env ]; then
  cp /workspaces/rag/frontend/.env.example /workspaces/rag/frontend/.env
  echo "✅ Frontend .env created"
fi

echo ""
echo "========================================"
echo "✨ Setup complete!"
echo "========================================"
echo ""
echo "📝 Next steps:"
echo "1. Open a terminal and run: npm run dev:codespaces"
echo "2. Or manually start:"
echo "   - Terminal 1: npm run backend:codespaces"
echo "   - Terminal 2: npm run frontend:codespaces"
echo ""
echo "🌐 The app will be available at the forwarded port URLs"
echo "========================================"
