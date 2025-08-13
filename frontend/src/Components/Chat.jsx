import React, { useState, useRef, useEffect } from "react";

const API_BASE = "http://localhost:8000";

export default function Chat() {
  const [file, setFile] = useState(null);
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([{ 
    role: "bot", 
    text: "Hello! I'm your AI assistant. Upload a document to get started, or just ask me anything!" 
  }]);
  const [loading, setLoading] = useState(false);
  const [documentUploaded, setDocumentUploaded] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const endRef = useRef();

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  async function uploadDocument() {
    if (!file) return;
    
    setLoading(true);
    setUploadProgress(0);
    
    const progressInterval = setInterval(() => {
      setUploadProgress(prev => Math.min(prev + 10, 90));
    }, 100);
    
    const formData = new FormData();
    formData.append("file", file);
    
    try {
      const res = await fetch(`${API_BASE}/upload-document`, { 
        method: "POST", 
        body: formData 
      });
      
      const data = await res.json();
      
      if (res.ok) {
        setUploadProgress(100);
        setTimeout(() => setUploadProgress(0), 1000);
        
        setMessages(m => [...m, { 
          role: "user", 
          text: `Uploaded ${file.name}` 
        }, { 
          role: "bot", 
          text: `${data.message}` 
        }]);
        setDocumentUploaded(true);
      } else {
        setMessages(m => [...m, { 
          role: "bot", 
          text: `Upload failed: ${data.error}` 
        }]);
      }
    } catch (err) {
      setMessages(m => [...m, { 
        role: "bot", 
        text: `Upload error: ${err.message}` 
      }]);
    } finally {
      setLoading(false);
      clearInterval(progressInterval);
    }
  }

  async function ask() {
    if (!question.trim()) return;
    
    const userMessage = question;
    setMessages(m => [...m, { role: "user", text: userMessage }]);
    setQuestion("");
    setLoading(true);
    
    try {
      const res = await fetch(`${API_BASE}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage }),
      });
      
      const data = await res.json();
      
      if (res.ok && data.reply) {
        setMessages(m => [...m, { role: "bot", text: data.reply }]);
      } else {
        setMessages(m => [...m, { role: "bot", text: `Error: ${data.error || 'Unknown error'}` }]);
      }
    } catch (err) {
      setMessages(m => [...m, { role: "bot", text: `Error: ${err.message}` }]);
    } finally {
      setLoading(false);
    }
  }

  const handleFileChange = (e) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setDocumentUploaded(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <h1 className="text-3xl font-bold text-white text-center">AI-DOCUMENT-SEARCH</h1>
          <p className="text-gray-400 text-center mt-2">Intelligent Document Analysis with AI</p>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Document Upload Section */}
        <div className="mb-8">
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <h2 className="text-xl font-semibold text-white mb-4">Upload Document</h2>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Select PDF File
                  </label>
                  <input
                    type="file"
                    accept="application/pdf"
                    onChange={handleFileChange}
                    className="block w-full text-sm text-gray-300 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-gray-700 file:text-white hover:file:bg-gray-600 transition-colors"
                  />
                </div>
                <button 
                  onClick={uploadDocument} 
                  disabled={loading || !file} 
                  className="px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg font-semibold text-white transition-colors"
                >
                  {loading ? "Uploading..." : "Upload PDF"}
                </button>
              </div>
              
              {/* Upload Progress */}
              {uploadProgress > 0 && (
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div 
                    className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${uploadProgress}%` }}
                  ></div>
                </div>
              )}
              
              {documentUploaded && (
                <div className="flex items-center space-x-2 text-green-400 bg-green-900/20 px-4 py-3 rounded-lg border border-green-700">
                  <span className="font-medium">Document uploaded successfully! You can now ask questions about it.</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Chat Section */}
        <div className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
          {/* Chat Header */}
          <div className="bg-gray-700 px-6 py-4 border-b border-gray-600">
            <h3 className="text-lg font-semibold text-white">Chat</h3>
          </div>

          {/* Messages */}
          <div className="h-96 overflow-y-auto p-6 space-y-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-md lg:max-w-lg ${m.role === "user" ? "order-2" : "order-1"}`}>
                  <div className={`px-4 py-3 rounded-lg ${
                    m.role === "user" 
                      ? "bg-blue-600 text-white" 
                      : "bg-gray-700 text-white"
                  }`}>
                    <p className="text-sm leading-relaxed">{m.text}</p>
                  </div>
                  <div className={`text-xs text-gray-400 mt-2 ${m.role === "user" ? "text-right" : "text-left"}`}>
                    {m.role === "user" ? "You" : "AI Assistant"}
                  </div>
                </div>
              </div>
            ))}
            
            {loading && (
              <div className="flex justify-start">
                <div className="max-w-md lg:max-w-lg">
                  <div className="bg-gray-700 px-4 py-3 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      <span className="text-gray-300 text-sm">AI is thinking...</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={endRef} />
          </div>

          {/* Chat Input */}
          <div className="bg-gray-700 px-6 py-4 border-t border-gray-600">
            <div className="flex space-x-3">
              <div className="flex-1">
                <input
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  placeholder={documentUploaded ? "Ask about the uploaded document..." : "Ask me anything..."}
                  className="w-full px-4 py-3 bg-gray-600 border border-gray-500 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  onKeyDown={(e) => { if (e.key === "Enter") ask(); }}
                />
              </div>
              <button 
                onClick={ask} 
                disabled={loading || !question.trim()} 
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg font-semibold text-white transition-colors"
              >
                Send
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
