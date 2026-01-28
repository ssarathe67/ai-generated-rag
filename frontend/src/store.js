import { create } from 'zustand';
import axios from 'axios';

function getApiUrl() {
  // For Codespaces, use the forwarded port URL
  if (typeof window !== 'undefined' && window.location.hostname.includes('github.dev')) {
    return `https://${window.location.hostname.split('-')[0]}-8000.preview.app.github.dev`;
  }
  return import.meta.env.VITE_API_URL || 'http://localhost:8000';
}

const apiClient = axios.create({
  baseURL: getApiUrl(),
});

export const useStore = create((set, get) => ({
  // State
  documents: [],
  messages: [],
  selectedDocId: null,
  isLoading: false,
  error: null,

  // Actions
  uploadDocument: async (title, content) => {
    set({ isLoading: true, error: null });
    try {
      const res = await apiClient.post('/documents/upload', { title, content });
      set((state) => ({
        documents: [...state.documents, res.data],
      }));
      return res.data.document_id;
    } catch (err) {
      set({ error: err.message });
      throw err;
    } finally {
      set({ isLoading: false });
    }
  },

  fetchDocuments: async () => {
    set({ isLoading: true, error: null });
    try {
      const res = await apiClient.get('/documents');
      set({ documents: res.data.documents });
    } catch (err) {
      set({ error: err.message });
    } finally {
      set({ isLoading: false });
    }
  },

  deleteDocument: async (docId) => {
    set({ isLoading: true, error: null });
    try {
      await apiClient.delete(`/documents/${docId}`);
      set((state) => ({
        documents: state.documents.filter((d) => d.id !== docId),
        selectedDocId: state.selectedDocId === docId ? null : state.selectedDocId,
      }));
    } catch (err) {
      set({ error: err.message });
    } finally {
      set({ isLoading: false });
    }
  },

  sendMessage: async (message) => {
    const { selectedDocId, messages } = get();
    set({ isLoading: true, error: null });

    const userMessage = { role: 'user', content: message, sources: [] };
    set((state) => ({
      messages: [...state.messages, userMessage],
    }));

    try {
      const res = await apiClient.post('/chat', {
        message,
        document_id: selectedDocId,
      });

      const assistantMessage = {
        role: 'assistant',
        content: res.data.response,
        sources: res.data.sources,
      };

      set((state) => ({
        messages: [...state.messages, assistantMessage],
      }));
    } catch (err) {
      set({ error: err.message });
      set((state) => ({
        messages: state.messages.slice(0, -1),
      }));
    } finally {
      set({ isLoading: false });
    }
  },

  setSelectedDocId: (docId) => set({ selectedDocId: docId }),
  clearMessages: () => set({ messages: [] }),
  clearError: () => set({ error: null }),
}));
