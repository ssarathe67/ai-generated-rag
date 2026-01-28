import { useState } from 'react';
import { useStore } from '../store';

export default function DocumentPanel() {
  const { documents, selectedDocId, setSelectedDocId, deleteDocument, uploadDocument, isLoading } = useStore();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [showForm, setShowForm] = useState(false);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    try {
      await uploadDocument(title, content);
      setTitle('');
      setContent('');
      setShowForm(false);
    } catch (err) {
      console.error('Upload failed:', err);
    }
  };

  return (
    <div className="hidden md:flex md:w-80 flex-col bg-slate-800 border-r border-slate-700">
      {/* Header */}
      <div className="p-4 border-b border-slate-700">
        <h2 className="text-xl font-bold text-white mb-4">Documents</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="w-full px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg font-semibold hover:from-blue-600 hover:to-purple-600 transition duration-200 flex items-center justify-center gap-2"
        >
          <span>➕</span> New Document
        </button>
      </div>

      {/* Upload Form */}
      {showForm && (
        <div className="p-4 border-b border-slate-700 bg-slate-700 bg-opacity-50">
          <form onSubmit={handleUpload} className="space-y-3">
            <input
              type="text"
              placeholder="Document title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 bg-slate-600 text-white rounded border border-slate-500 focus:border-blue-500 focus:outline-none text-sm"
            />
            <textarea
              placeholder="Paste your document content here..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full px-3 py-2 bg-slate-600 text-white rounded border border-slate-500 focus:border-blue-500 focus:outline-none text-sm h-24 resize-none"
            />
            <div className="flex gap-2">
              <button
                type="submit"
                disabled={isLoading || !title.trim() || !content.trim()}
                className="flex-1 px-3 py-2 bg-green-600 text-white rounded font-semibold hover:bg-green-700 transition disabled:opacity-50 text-sm"
              >
                {isLoading ? 'Uploading...' : 'Upload'}
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="flex-1 px-3 py-2 bg-slate-600 text-white rounded font-semibold hover:bg-slate-500 transition text-sm"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Documents List */}
      <div className="flex-1 overflow-y-auto">
        {documents.length === 0 ? (
          <div className="p-4 text-center text-slate-400">
            <p className="text-sm">No documents yet</p>
            <p className="text-xs mt-2">Add a document to get started!</p>
          </div>
        ) : (
          <div className="space-y-2 p-4">
            {documents.map((doc) => (
              <div
                key={doc.id}
                className={`p-3 rounded-lg border cursor-pointer transition duration-200 ${
                  selectedDocId === doc.id
                    ? 'bg-blue-600 bg-opacity-20 border-blue-500'
                    : 'bg-slate-700 border-slate-600 hover:border-slate-500'
                }`}
              >
                <div onClick={() => setSelectedDocId(doc.id)}>
                  <h3 className="font-semibold text-white text-sm truncate">{doc.title}</h3>
                  <p className="text-xs text-slate-400 mt-1">{doc.chunk_count} chunks</p>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteDocument(doc.id);
                  }}
                  className="mt-2 w-full px-2 py-1 bg-red-600 bg-opacity-20 text-red-400 rounded text-xs hover:bg-opacity-30 transition"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
