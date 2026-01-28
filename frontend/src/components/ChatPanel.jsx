import { useState, useEffect, useRef } from 'react';
import { useStore } from '../store';

export default function ChatPanel() {
  const { messages, sendMessage, isLoading, selectedDocId, documents, clearMessages, error, clearError } = useStore();
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    if (!selectedDocId && documents.length > 0) {
      alert('Please select a document first');
      return;
    }

    const message = input.trim();
    setInput('');
    await sendMessage(message);
  };

  const selectedDoc = documents.find((d) => d.id === selectedDocId);

  return (
    <div className="flex-1 flex flex-col bg-slate-800 md:rounded-lg md:shadow-xl overflow-hidden">
      {/* Chat Header */}
      <div className="p-4 border-b border-slate-700 bg-slate-700 bg-opacity-50">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-white">Chat</h2>
            {selectedDoc ? (
              <p className="text-sm text-blue-300">📄 {selectedDoc.title}</p>
            ) : documents.length === 0 ? (
              <p className="text-sm text-orange-300">⚠️ Add a document to start</p>
            ) : (
              <p className="text-sm text-orange-300">⚠️ Select a document</p>
            )}
          </div>
          <button
            onClick={clearMessages}
            className="px-3 py-1 text-sm bg-slate-600 text-white rounded hover:bg-slate-500 transition"
          >
            Clear
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center text-slate-400">
              <p className="text-xl mb-2">💬</p>
              <p className="text-sm">Select a document and start asking questions!</p>
            </div>
          </div>
        ) : (
          <>
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-xs md:max-w-md lg:max-w-lg px-4 py-3 rounded-lg ${
                    msg.role === 'user'
                      ? 'bg-blue-600 text-white rounded-br-none'
                      : 'bg-slate-700 text-slate-100 rounded-bl-none'
                  }`}
                >
                  <p className="text-sm leading-relaxed">{msg.content}</p>

                  {/* Sources */}
                  {msg.sources && msg.sources.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-opacity-30 border-white">
                      <p className="text-xs font-semibold mb-2 opacity-70">Sources:</p>
                      <div className="space-y-1">
                        {msg.sources.map((source, sidx) => (
                          <div key={sidx} className="text-xs bg-black bg-opacity-20 p-2 rounded">
                            <p className="font-semibold">{source.title}</p>
                            <p className="opacity-80 truncate">{source.content}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-slate-700 text-slate-100 px-4 py-3 rounded-lg rounded-bl-none">
                  <div className="flex gap-2">
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </>
        )}

        {error && (
          <div className="bg-red-600 bg-opacity-20 border border-red-500 text-red-300 px-4 py-2 rounded text-sm flex items-center justify-between">
            <span>⚠️ {error}</span>
            <button onClick={clearError} className="font-bold">×</button>
          </div>
        )}
      </div>

      {/* Input Form */}
      <form onSubmit={handleSend} className="p-4 border-t border-slate-700 bg-slate-700 bg-opacity-50">
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Ask a question..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isLoading || !selectedDocId}
            className="flex-1 px-4 py-2 bg-slate-600 text-white rounded-lg border border-slate-500 focus:border-blue-500 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim() || !selectedDocId}
            className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg font-semibold hover:from-blue-600 hover:to-purple-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? '⏳' : '➤'}
          </button>
        </div>
      </form>
    </div>
  );
}
