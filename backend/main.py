from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import os
from dotenv import load_dotenv
import uvicorn

from rag_engine import RAGEngine
from codespaces_config import CodespacesConfig

load_dotenv()

app = FastAPI(title="RAG Chat Application", version="1.0.0")

# CORS middleware
cors_origins = CodespacesConfig.get_cors_origins()
print(f"🌐 CORS Origins: {cors_origins}")

app.add_middleware(
    CORSMiddleware,
    allow_origins=cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize RAG Engine
rag_engine = RAGEngine()


class DocumentUpload(BaseModel):
    title: str
    content: str


class ChatMessage(BaseModel):
    message: str
    document_id: Optional[str] = None


class ChatResponse(BaseModel):
    response: str
    sources: List[dict] = []


class DocumentInfo(BaseModel):
    id: str
    title: str
    chunk_count: int


@appenvironment = "GitHub Codespaces" if CodespacesConfig.is_codespaces() else "Local"
    print(f"🚀 RAG Engine initialized ({environment})")
    print(f"📍 Frontend URL: {CodespacesConfig.get_frontend_url()}")
    print(f"📍 API URL: {CodespacesConfig.get_api_url()}
async def startup_event():
    """Initialize the RAG engine on startup"""
    print("RAG Engine initialized")


@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy"}


@app.post("/documents/upload")
async def upload_document(doc: DocumentUpload):
    """Upload a document for RAG"""
    try:
        doc_id = rag_engine.add_document(doc.title, doc.content)
        return {
            "success": True,
            "document_id": doc_id,
            "title": doc.title,
            "message": "Document uploaded successfully"
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


@app.get("/documents")
async def list_documents():
    """List all uploaded documents"""
    try:
        documents = rag_engine.list_documents()
        return {"documents": documents}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


@app.delete("/documents/{doc_id}")
async def delete_document(doc_id: str):
    """Delete a document"""
    try:
        rag_engine.delete_document(doc_id)
        return {"success": True, "message": "Document deleted successfully"}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


@app.post("/chat", response_model=ChatResponse)
async def chat(chat_msg: ChatMessage):
    """Chat with the RAG system"""
    try:
        response, sources = rag_engine.query(
            chat_msg.message,
            doc_id=chat_msg.document_id
        )
        return ChatResponse(response=response, sources=sources)
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


@app.post("/chat/stream")
async def chat_stream(chat_msg: ChatMessage):
    """Stream chat responses (for real-time updates)"""
    try:
        async def event_generator():
            for chunk in rag_engine.query_stream(
                chat_msg.message,
                doc_id=chat_msg.document_id
            ):
                yield f"data: {chunk}\n\n"
        
        return event_generator()
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


@app.get("/documents/{doc_id}")
async def get_document(doc_id: str):
    """Get document details"""
    try:
        doc = rag_engine.get_document(doc_id)
        return doc
    except Exception as e:
        raise HTTPException(status_code=404, detail=str(e))
host = "0.0.0.0"
    port = int(os.environ.get("PORT", 8000))
    print(f"\n{'='*50}")
    print(f"🔧 Starting RAG Chat Backend")
    print(f"{'='*50}\n")
    uvicorn.run(app, host=host, port=port

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
