import os
import uuid
from typing import List, Tuple, Dict, Generator, Optional
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain_community.vectorstores import Chroma
from langchain.embeddings import HuggingFaceEmbeddings
from langchain.schema import Document
from langchain.chains import RetrievalQA
from langchain.llms import Ollama
from datetime import datetime
import json
from codespaces_config import CodespacesConfig

class RAGEngine:
    def __init__(self, persist_dir: str = "./data/vectorstore"):
        """Initialize the RAG Engine"""
        self.persist_dir = persist_dir
        os.makedirs(persist_dir, exist_ok=True)
        
        # Initialize embeddings
        self.embeddings = HuggingFaceEmbeddings(
            model_name="all-MiniLM-L6-v2",
            model_kwargs={"device": "cpu"}
        )
        
        # Initialize vector store
        self.vector_store = Chroma(
            persist_directory=persist_dir,
            embedding_function=self.embeddings,
            collection_name="rag_documents"
        )
        
        # Initialize LLM (using Ollama for local inference)
        # You can change this to OpenAI or other providers
        try:
            ollama_url = CodespacesConfig.get_ollama_url()
            self.llm = Ollama(model="mistral", base_url=ollama_url)
            print("✅ Ollama LLM initialized successfully")
        except Exception as e:
            # Fallback to a simpler setup
            self.llm = None
            print(f"⚠️  Warning: Ollama not available. Install Ollama for better performance. Error: {str(e)}")
        
        # Document metadata storage
        self.metadata_file = os.path.join(persist_dir, "metadata.json")
        self.documents_metadata = self._load_metadata()
        
        # Text splitter
        self.text_splitter = RecursiveCharacterTextSplitter(
            chunk_size=1000,
            chunk_overlap=200,
        )
    
    def _load_metadata(self) -> Dict:
        """Load document metadata"""
        if os.path.exists(self.metadata_file):
            try:
                with open(self.metadata_file, 'r') as f:
                    return json.load(f)
            except:
                return {}
        return {}
    
    def _save_metadata(self):
        """Save document metadata"""
        os.makedirs(os.path.dirname(self.metadata_file), exist_ok=True)
        with open(self.metadata_file, 'w') as f:
            json.dump(self.documents_metadata, f, indent=2)
    
    def add_document(self, title: str, content: str) -> str:
        """Add a document to the RAG system"""
        doc_id = str(uuid.uuid4())
        
        # Split text into chunks
        chunks = self.text_splitter.split_text(content)
        
        # Create documents with metadata
        docs = [
            Document(
                page_content=chunk,
                metadata={
                    "doc_id": doc_id,
                    "title": title,
                    "chunk_index": i,
                    "timestamp": datetime.now().isoformat()
                }
            )
            for i, chunk in enumerate(chunks)
        ]
        
        # Add to vector store
        self.vector_store.add_documents(docs)
        
        # Save metadata
        self.documents_metadata[doc_id] = {
            "id": doc_id,
            "title": title,
            "chunk_count": len(chunks),
            "created_at": datetime.now().isoformat(),
            "content_length": len(content)
        }
        self._save_metadata()
        
        return doc_id
    
    def list_documents(self) -> List[Dict]:
        """List all documents"""
        return list(self.documents_metadata.values())
    
    def get_document(self, doc_id: str) -> Dict:
        """Get document details"""
        if doc_id not in self.documents_metadata:
            raise ValueError(f"Document {doc_id} not found")
        return self.documents_metadata[doc_id]
    
    def delete_document(self, doc_id: str):
        """Delete a document"""
        if doc_id not in self.documents_metadata:
            raise ValueError(f"Document {doc_id} not found")
        
        # Remove from vector store
        self.vector_store._collection.delete(
            where={"doc_id": doc_id}
        )
        
        # Remove from metadata
        del self.documents_metadata[doc_id]
        self._save_metadata()
    
    def query(self, query_text: str, doc_id: Optional[str] = None, k: int = 5) -> Tuple[str, List[Dict]]:
        """Query the RAG system"""
        # Filter by document if specified
        filter_dict = {"doc_id": doc_id} if doc_id else None
        
        # Retrieve relevant documents
        docs = self.vector_store.similarity_search_with_score(
            query_text,
            k=k,
            filter=filter_dict
        )
        
        if not docs:
            return "No relevant documents found.", []
        
        # Prepare context
        context = "\n\n".join([doc.page_content for doc, _ in docs])
        
        # Prepare prompt
        prompt = f"""Based on the following context, answer the question. If you cannot find the answer in the context, say so.

Context:
{context}

Question: {query_text}

Answer:"""
        
        # Generate response
        if self.llm:
            response = self.llm(prompt)
        else:
            response = f"Context provided: {len(docs)} relevant chunks found. LLM not available."
        
        # Format sources
        sources = [
            {
                "title": doc.metadata.get("title"),
                "chunk_index": doc.metadata.get("chunk_index"),
                "score": float(score),
                "content": doc.page_content[:200] + "..."
            }
            for doc, score in docs
        ]
        
        return response, sources
    
    def query_stream(self, query_text: str, doc_id: Optional[str] = None, k: int = 5) -> Generator[str, None, None]:
        """Stream query responses (placeholder for streaming support)"""
        response, sources = self.query(query_text, doc_id, k)
        for chunk in response.split():
            yield chunk + " "
