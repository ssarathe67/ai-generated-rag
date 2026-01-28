export default function Header() {
  return (
    <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 md:p-6 shadow-lg">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
              <span className="text-xl">📚</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold">RAG Chat</h1>
          </div>
          <p className="text-sm md:text-base text-blue-100">AI-Powered Document Assistant</p>
        </div>
      </div>
    </header>
  );
}
