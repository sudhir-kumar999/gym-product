import React, { useState, useRef } from 'react';
import { X, MessageCircle } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const apiKey = import.meta.env.VITE_GEMINI_API_KEY || '';

export default function ChatWithAIPopup() {
  const location = useLocation();
  if (location.pathname === '/chat') return null;
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { role: 'ai', text: 'Hi! I am your AI assistant. How can I help you today?' }
  ]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [open, setOpen] = useState(false);
  const chatEndRef = useRef(null);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || !apiKey.trim()) return;
    setMessages((msgs) => [...msgs, { role: 'user', text: input }]);
    setLoading(true);
    setError('');
    setInput('');
    try {
      const res = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-goog-api-key': apiKey
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                { text: input }
              ]
            }
          ]
        })
      });
      const data = await res.json();
      const aiText = data?.candidates?.[0]?.content?.parts?.[0]?.text || 'Sorry, I could not understand.';
      setMessages((msgs) => [...msgs, { role: 'ai', text: aiText }]);
    } catch (err) {
      setError('Failed to connect to Gemini API.');
    }
    setLoading(false);
    setTimeout(() => chatEndRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
  };

  // Helper to format Gemini response as interactive bullet points and headings
  function renderGeminiResponse(text) {
    // Remove stars, emojis, and extra symbols
    let clean = text.replace(/[★☆•\-*→➡️✅❌✔️✖️👉👉🏻👉🏼👉🏽👉🏾👉🏿]/g, '').replace(/\n/g, '\n');
    // Split into lines
    const lines = clean.split(/\n|\r/).map(l => l.trim()).filter(Boolean);
    const elements = [];
    let inList = false;
    let listItems = [];
    lines.forEach((line, i) => {
      // Heading: ALL CAPS or ends with a colon
      if (/^[A-Z0-9\s]+$/.test(line) && line.length > 3 || /:$/g.test(line)) {
        if (inList && listItems.length) {
          elements.push(
            <ul className="space-y-2 ml-4 mb-2" key={`ul-${i}`}>{listItems}</ul>
          );
          listItems = [];
          inList = false;
        }
        elements.push(
          <div key={`h-${i}`} className="font-bold text-lg text-orange-600 mt-4 mb-1">{line.replace(/:$/, '')}</div>
        );
      } else if (/^[-•*]/.test(line)) {
        inList = true;
        listItems.push(
          <li key={`li-${i}`} className="flex items-start gap-2">
            <span className="mt-1 w-2 h-2 rounded-full bg-gradient-to-r from-red-500 to-orange-500 inline-block flex-shrink-0"></span>
            <span className="text-gray-800 dark:text-gray-100">{line.replace(/^[-•*]/, '').trim()}</span>
          </li>
        );
      } else if (inList && line.length < 100) {
        // Treat short lines after a list as list items
        listItems.push(
          <li key={`li-${i}`} className="flex items-start gap-2">
            <span className="mt-1 w-2 h-2 rounded-full bg-gradient-to-r from-red-500 to-orange-500 inline-block flex-shrink-0"></span>
            <span className="text-gray-800 dark:text-gray-100">{line.trim()}</span>
          </li>
        );
      } else {
        if (inList && listItems.length) {
          elements.push(
            <ul className="space-y-2 ml-4 mb-2" key={`ul-${i}`}>{listItems}</ul>
          );
          listItems = [];
          inList = false;
        }
        elements.push(
          <div key={`p-${i}`} className="text-gray-800 dark:text-gray-100 mb-2">{line}</div>
        );
      }
    });
    if (inList && listItems.length) {
      elements.push(
        <ul className="space-y-2 ml-4 mb-2" key={`ul-last`}>{listItems}</ul>
      );
    }
    return <div>{elements}</div>;
  }

  return (
    <>
      {/* Floating Chat Button */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-6 right-6 md:left-6 md:right-auto z-[9999] bg-gradient-to-r from-red-500 to-orange-500 text-white p-4 rounded-full shadow-lg hover:scale-110 transition-all flex items-center gap-2"
          style={{ marginBottom: '4rem' }}
          aria-label="Open Chat With AI"
        >
          <MessageCircle className="h-6 w-6" />
          <span className="hidden sm:inline font-bold">Chat With AI</span>
        </button>
      )}
      {/* Chat Popup */}
      {open && (
        <div className="fixed bottom-24 right-6 md:left-6 md:right-auto z-[9999] w-[95vw] max-w-md bg-white dark:bg-gray-800 rounded-2xl shadow-2xl flex flex-col h-[70vh] border border-gray-200 dark:border-gray-700 animate-fade-in-up">
          <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-red-500 to-orange-500 rounded-t-2xl">
            <h1 className="text-lg font-bold text-white">Chat With AI</h1>
            <button onClick={() => setOpen(false)} className="p-2 rounded-full hover:bg-white/20 transition-all" aria-label="Close Chat">
              <X className="h-5 w-5 text-white" />
            </button>
          </div>
          {!apiKey && (
            <div className="text-red-600 bg-red-100 border border-red-300 rounded-lg p-3 m-4 text-center font-semibold">
              Gemini API key is missing. Please set <span className="font-mono">VITE_GEMINI_API_KEY</span> in your <span className="font-mono">.env</span> file and restart the server.
            </div>
          )}
          <div className="flex-1 overflow-y-auto bg-gray-100 dark:bg-gray-900 rounded-xl p-4">
            {messages.map((msg, i) => (
              <div key={i} className={`mb-3 flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] px-4 py-2 rounded-2xl shadow text-base whitespace-pre-line ${
                  msg.role === 'user'
                    ? 'bg-gradient-to-r from-red-500 to-orange-500 text-white rounded-br-none'
                    : 'bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-bl-none border border-gray-200 dark:border-gray-700'
                }`}>
                  {msg.role === 'ai' ? renderGeminiResponse(msg.text) : msg.text}
                </div>
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>
          {error && <div className="text-red-500 text-center mb-2">{error}</div>}
          <form onSubmit={handleSend} className="flex gap-2 p-4 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 rounded-b-2xl">
            <input
              type="text"
              className="flex-1 p-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-900"
              placeholder="Type your message..."
              value={input}
              onChange={e => setInput(e.target.value)}
              disabled={loading || !apiKey}
            />
            <button
              type="submit"
              className="px-6 py-3 bg-gradient-to-r from-red-500 to-orange-500 text-white rounded-xl font-bold shadow-lg hover:from-red-600 hover:to-orange-600 transition-all duration-300 disabled:opacity-60"
              disabled={loading || !input.trim() || !apiKey}
            >
              {loading ? '...' : 'Send'}
            </button>
          </form>
        </div>
      )}
    </>
  );
} 