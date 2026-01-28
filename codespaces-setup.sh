#!/bin/bash

# RAG Chat - Codespaces Development Script

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Check if running in Codespaces
if [ -z "$CODESPACES" ]; then
    echo -e "${YELLOW}⚠️  This script is optimized for GitHub Codespaces${NC}"
    echo -e "${YELLOW}For local development, use: npm run dev in frontend and python -m uvicorn main:app --reload in backend${NC}"
fi

echo -e "${BLUE}"
echo "╔════════════════════════════════════════════╗"
echo "║   RAG Chat - GitHub Codespaces Setup       ║"
echo "╚════════════════════════════════════════════╝"
echo -e "${NC}"

# Install backend dependencies
echo -e "${BLUE}📦 Installing backend dependencies...${NC}"
cd /workspaces/rag/backend || exit 1
pip install -q -r requirements.txt
echo -e "${GREEN}✅ Backend dependencies installed${NC}"

# Install frontend dependencies
echo -e "${BLUE}📦 Installing frontend dependencies...${NC}"
cd /workspaces/rag/frontend || exit 1
npm install -q
echo -e "${GREEN}✅ Frontend dependencies installed${NC}"

# Create data directories
echo -e "${BLUE}📁 Creating data directories...${NC}"
mkdir -p /workspaces/rag/backend/data/vectorstore
mkdir -p /workspaces/rag/backend/data/logs
echo -e "${GREEN}✅ Data directories created${NC}"

# Setup environment files
echo -e "${BLUE}⚙️  Setting up environment files...${NC}"
if [ ! -f /workspaces/rag/backend/.env ]; then
    cp /workspaces/rag/backend/.env.example /workspaces/rag/backend/.env
    echo -e "${GREEN}✅ Backend .env created${NC}"
else
    echo -e "${YELLOW}⏭️  Backend .env already exists${NC}"
fi

if [ ! -f /workspaces/rag/frontend/.env ]; then
    cp /workspaces/rag/frontend/.env.example /workspaces/rag/frontend/.env
    echo -e "${GREEN}✅ Frontend .env created${NC}"
else
    echo -e "${YELLOW}⏭️  Frontend .env already exists${NC}"
fi

echo ""
echo -e "${GREEN}╔════════════════════════════════════════════╗${NC}"
echo -e "${GREEN}║        ✨ Setup Complete!                  ║${NC}"
echo -e "${GREEN}╚════════════════════════════════════════════╝${NC}"
echo ""
echo -e "${BLUE}Next Steps:${NC}"
echo -e "${YELLOW}1. Open 2 terminals in Codespaces${NC}"
echo ""
echo -e "${YELLOW}Terminal 1 (Backend):${NC}"
echo -e "   cd backend"
echo -e "   python -m uvicorn main:app --reload --host 0.0.0.0"
echo ""
echo -e "${YELLOW}Terminal 2 (Frontend):${NC}"
echo -e "   cd frontend"
echo -e "   npm run dev:codespaces"
echo ""
echo -e "${BLUE}Port Forwarding:${NC}"
echo -e "   Frontend: Port 5173"
echo -e "   Backend:  Port 8000"
echo ""
echo -e "${BLUE}The app will automatically use the Codespaces forwarded URLs!${NC}"
echo ""
