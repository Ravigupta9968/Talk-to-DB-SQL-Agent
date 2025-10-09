import { useState, useRef, useEffect } from 'react';
import { Send, Database, User, Bot, Loader2, ChevronRight, BotMessageSquareIcon } from 'lucide-react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const SqlChat = () => {
  const [messages, setMessages] = useState([]); 
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSearch = async (manualQuery = null) => {
    const textToSend = manualQuery || query;
    if (!textToSend.trim()) return;

    const newMessages = [...messages, { role: 'user', content: textToSend }];
    setMessages(newMessages);
    setQuery('');
    setLoading(true);

    try {
      const res = await axios.post('http://localhost:8000/chat', { question: textToSend });
      setMessages([...newMessages, { 
        role: 'ai', 
        content: res.data.response 
      }]);
    } catch (error) {
      setMessages([...newMessages, { role: 'ai', content: " Error connecting to Database." }]);
    }
    setLoading(false);
  };


  const dbSchema = [
    { name: "iot_devices", columns: ["device_id", "location", "status"] },
    { name: "company_finances", columns: ["category", "amount", "date"] },
    { name: "employees", columns: ["name", "role", "salary", "dept"] },
    { name: "products", columns: ["name", "stock", "price"] },
  ];

  const suggestions = [
    "Who has the highest salary?",
    "Show me all Faulty devices",
    "Total revenue vs R&D expenses",
    "List top 3 expensive products"
  ];

  return (
    <div className="layout">
      
     
      <div className="chat-container">
       
        <div className="header">
          <div className="logo-section">
            <div className="logo-icon"><Database size={20} color="#fff"/></div>
            <div>
              <h2>Talk-to-DB <span className="badge">AI Agent</span></h2>
              <p className="subtitle">Autonomous SQL Data Analyst</p>
            </div>
          </div>
          <div className="status-dot"><span className="dot"></span> Online</div>
        </div>

       
        <div className="messages-area">
          {messages.length === 0 ? (
            <div className="welcome-screen">
              <div className="hero-icon"><BotMessageSquareIcon size={40} /></div>
              <h1>Welcome back, Analyst</h1>
              <p>I am connected to your <strong> Database</strong>. What would you like to know today?</p>
              
              <div className="suggestion-grid">
                {suggestions.map((s, i) => (
                  <button key={i} onClick={() => handleSearch(s)} className="suggestion-card">
                    {s} <ChevronRight size={14} />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((msg, idx) => (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`message-wrapper ${msg.role}`}
              >
                <div className="avatar">
                  {msg.role === 'ai' ? <Bot size={20} /> : <User size={20} />}
                </div>
                <div className="message-box">
                  {msg.role === 'ai' ? (
                    <div className="markdown-content">
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>{msg.content}</ReactMarkdown>
                    </div>
                  ) : msg.content}
                </div>
              </motion.div>
            ))
          )}
          {loading && <div className="loading"><Loader2 className="spin" size={18} /> Generating SQL & Analyzing Data...</div>}
          <div ref={scrollRef} />
        </div>

        
        <div className="input-area">
          <div className="input-wrapper">
            <input 
              type="text" 
              placeholder="Ask a data question..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            />
            <button onClick={() => handleSearch()} disabled={loading || !query.trim()}>
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>

      

      <style jsx="true">{`

        .layout { display: flex; height: 100vh; background: linear-gradient(180deg, #1d3e8bff 0%, #9ba2beff 100%); font-family: 'Inter', sans-serif; color: #f8fafc; overflow: hidden; }
        
      
        .chat-container { flex: 1; display: flex; flex-direction: column; position: relative; }
        
       
        .schema-sidebar { 
          width: 300px; 
          background: #1e293b; 
          border-left: 1px solid #334155; 
          padding: 20px; 
          overflow-y: auto;
          display: none; /* Mobile hidden */
        }
        @media (min-width: 1000px) { .schema-sidebar { display: block; } }

        .schema-sidebar h3 { display: flex; align-items: center; gap: 10px; font-size: 0.9rem; color: #94a3b8; margin-bottom: 20px; text-transform: uppercase; letter-spacing: 1px; }
        .table-card { background: rgba(255,255,255,0.03); border: 1px solid #334155; border-radius: 8px; padding: 12px; margin-bottom: 12px; }
        .table-name { font-weight: 600; color: #38bdf8; margin-bottom: 8px; font-size: 0.9rem; }
        .column-list { display: flex; flex-wrap: wrap; gap: 6px; }
        .col-tag { background: #0f172a; padding: 2px 6px; border-radius: 4px; font-size: 0.75rem; color: #94a3b8; border: 1px solid #334155; }

        .header { padding: 15px 25px; background: rgba(15, 23, 42, 0.8); backdrop-filter: blur(10px); border-bottom: 1px solid #334155; display: flex; justify-content: space-between; align-items: center; z-index: 10; }
        .logo-section { display: flex; align-items: center; gap: 12px; }
        .logo-icon { width: 35px; height: 35px; background: linear-gradient(135deg, #10b981, #059669); border-radius: 8px; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3); }
        .header h2 { margin: 0; font-size: 1.1rem; display: flex; align-items: center; gap: 10px; }
        .subtitle { margin: 0; font-size: 0.75rem; color: #94a3b8; }
        .badge { background: #334155; color: #fff; padding: 2px 8px; border-radius: 12px; font-size: 0.65rem; }
        .status-dot { display: flex; align-items: center; gap: 6px; font-size: 0.8rem; color: #10b981; }
        .dot { width: 8px; height: 8px; background: #10b981; border-radius: 50%; box-shadow: 0 0 10px #10b981; }

        
        .welcome-screen { display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; text-align: center; padding: 40px; }
        .hero-icon { color: #10b981; margin-bottom: 20px; animation: float 3s ease-in-out infinite; }
        .welcome-screen h1 { font-size: 2rem; margin-bottom: 10px; background: linear-gradient(to right, #fff, #94a3b8); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
        .welcome-screen p { color: #f7f9fdff; max-width: 500px; margin-bottom: 40px; line-height: 1.6; }
        
        .suggestion-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px; width: 100%; max-width: 600px; }
        .suggestion-card { background: #2e5594ff; border: 1px solid #000000ff; padding: 15px; border-radius: 10px; color: #cbd5e1; cursor: pointer; text-align: left; display: flex; justify-content: space-between; align-items: center; transition: 0.2s; }
        .suggestion-card:hover { border-color: #0641e2ff; background: rgba(16, 55, 185, 0.05); color: #fff; transform: translateY(-2px); }

       
        .messages-area { flex: 1; padding: 20px; overflow-y: auto; display: flex; flex-direction: column; gap: 20px; }
        .message-wrapper { display: flex; gap: 15px; max-width: 80%; }
        .message-wrapper.user { align-self: flex-end; flex-direction: row-reverse; }
        .avatar { width: 35px; height: 35px; border-radius: 50%; display: flex; align-items: center; justify-content: center; background: #334155; color: #cbd5e1; flex-shrink: 0; }
        .message-wrapper.user .avatar { background: #10b981; color: #000; }
        
        .message-box { padding: 12px 18px; border-radius: 12px; font-size: 0.95rem; line-height: 1.6; background: #1e293b; border: 1px solid #334155; box-shadow: 0 4px 6px rgba(0,0,0,0.1); }
        .message-wrapper.user .message-box { background: #10b981; color: #0f172a; border: none; font-weight: 500; }
        
        
        .markdown-content table { width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 0.9rem; background: #0f172a; border-radius: 8px; overflow: hidden; }
        .markdown-content th { background: #334155; color: #fff; padding: 10px; text-align: left; }
        .markdown-content td { padding: 10px; border-bottom: 1px solid #1e293b; color: #cbd5e1; }
        .markdown-content tr:last-child td { border-bottom: none; }

        
        .input-area { padding: 20px; border-top: 1px solid #334155; background: #0f172a; }
        .input-wrapper { display: flex; gap: 10px; max-width: 900px; margin: 0 auto; background: #1e293b; padding: 5px; border-radius: 12px; border: 1px solid #334155; focus-within: border-color: #10b981; transition: 0.3s; }
        input { flex: 1; background: transparent; border: none; padding: 12px 15px; color: #fff; outline: none; font-size: 1rem; }
        button { background: #2443a8ff; color: #000; border: none; padding: 10px 15px; border-radius: 8px; cursor: pointer; transition: 0.2s; }
        button:hover { opacity: 0.9; transform: scale(1.05); }
        button:disabled { background: #334155; color: #64748b; cursor: not-allowed; transform: none; }

        .loading { display: flex; align-items: center; gap: 10px; color: #94a3b8; font-size: 0.9rem; margin-left: 50px; }
        .spin { animation: spin 1s linear infinite; }
        @keyframes spin { 100% { transform: rotate(360deg); } }
        @keyframes float { 0% { transform: translateY(0px); } 50% { transform: translateY(-10px); } 100% { transform: translateY(0px); } }
      `}</style>
    </div>
  );
};

export default SqlChat;