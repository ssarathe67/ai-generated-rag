import os
from typing import Optional

class CodespacesConfig:
    """Helper class to detect and configure for GitHub Codespaces"""
    
    @staticmethod
    def is_codespaces() -> bool:
        """Check if running in GitHub Codespaces"""
        return "CODESPACES" in os.environ or "GITHUB_CODESPACES" in os.environ
    
    @staticmethod
    def get_api_url() -> str:
        """Get the API URL based on environment"""
        if CodespacesConfig.is_codespaces():
            # In Codespaces, use the port-forwarded URL
            codespace_name = os.environ.get("CODESPACE_NAME", "localhost")
            return f"https://{codespace_name}-8000.preview.app.github.dev"
        return "http://localhost:8000"
    
    @staticmethod
    def get_frontend_url() -> str:
        """Get the frontend URL based on environment"""
        if CodespacesConfig.is_codespaces():
            codespace_name = os.environ.get("CODESPACE_NAME", "localhost")
            return f"https://{codespace_name}-5173.preview.app.github.dev"
        return "http://localhost:5173"
    
    @staticmethod
    def get_cors_origins() -> list:
        """Get CORS origins based on environment"""
        if CodespacesConfig.is_codespaces():
            codespace_name = os.environ.get("CODESPACE_NAME", "localhost")
            return [
                f"https://{codespace_name}-5173.preview.app.github.dev",
                "http://localhost:5173",
                "http://localhost:3000",
            ]
        return [
            "http://localhost:5173",
            "http://localhost:3000",
            "http://127.0.0.1:5173",
            "http://127.0.0.1:3000",
        ]
    
    @staticmethod
    def get_ollama_url() -> str:
        """Get Ollama URL based on environment"""
        if CodespacesConfig.is_codespaces():
            codespace_name = os.environ.get("CODESPACE_NAME", "localhost")
            return f"https://{codespace_name}-11434.preview.app.github.dev"
        return os.environ.get("OLLAMA_BASE_URL", "http://localhost:11434")
