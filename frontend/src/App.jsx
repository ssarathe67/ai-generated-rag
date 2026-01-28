import './App.css';
import { useEffect } from 'react';
import { useStore } from './store';
import DocumentPanel from './components/DocumentPanel';
import ChatPanel from './components/ChatPanel';
import Header from './components/Header';

function App() {
  const { fetchDocuments } = useStore();

  useEffect(() => {
    fetchDocuments();
  }, []);

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      <Header />
      <div className="flex flex-1 overflow-hidden gap-0 md:gap-4 md:p-4">
        <DocumentPanel />
        <ChatPanel />
      </div>
    </div>
  );
}

export default App;
