#!/bin/bash

echo "=================================="
echo "RAG Chat Application - Setup Script"
echo "=================================="
echo ""

echo "Installing backend dependencies..."
cd backend
pip install -r requirements.txt
echo "Backend dependencies installed!"
cd ..

echo ""
echo "Installing frontend dependencies..."
cd frontend
npm install
echo "Frontend dependencies installed!"
cd ..

echo ""
echo "=================================="
echo "Setup complete!"
echo ""
echo "To start the application:"
echo "1. Start Ollama (if using local LLM):"
echo "   ollama serve"
echo ""
echo "2. Start the backend:"
echo "   cd backend"
echo "   python -m uvicorn main:app --reload"
echo ""
echo "3. In another terminal, start the frontend:"
echo "   cd frontend"
echo "   npm run dev"
echo ""
echo "4. Open http://localhost:5173 in your browser"
echo "=================================="
