// Chat With AI page using Gemini 2.0 Flash API. Uses .env key only.
import React, { useState, useRef } from 'react';
import { products } from '../data/mockData';

const apiKey = import.meta.env.VITE_GEMINI_API_KEY || '';

export default function ChatWithAI() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { role: 'ai', text: 'Hi! I am your AI assistant. How can I help you today?' }
  ]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const chatEndRef = useRef(null);
  const [showWorkplanInput, setShowWorkplanInput] = useState(false);
  const [workplanGoal, setWorkplanGoal] = useState('');
  const [showProductSuggestInput, setShowProductSuggestInput] = useState(false);
  const [productSuggestQuery, setProductSuggestQuery] = useState('');

  // Category/feature buttons and example prompts
  const categories = [
    {
      name: 'Gym',
      prompt: 'Suggest a gym workout routine for beginners and recommend a product from your store.'
    },
    {
      name: 'Health',
      prompt: 'Share a health tip and recommend a health-related product from your store.'
    },
    {
      name: 'Supplements',
      prompt: 'What supplements should I take for muscle gain? Suggest a supplement from your store.'
    },
    {
      name: 'Equipment',
      prompt: 'Recommend a piece of gym equipment for home workouts and explain its benefits.'
    },
    {
      name: 'Diet',
      prompt: 'Suggest a healthy diet plan for weight loss and recommend a related product.'
    }
  ];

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

  const handleCategory = async (catPrompt, catName) => {
    if (!apiKey.trim()) return;
    setMessages((msgs) => [...msgs, { role: 'user', text: catPrompt }]);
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
                { text: catPrompt }
              ]
            }
          ]
        })
      });
      const data = await res.json();
      const aiText = data?.candidates?.[0]?.content?.parts?.[0]?.text || 'Sorry, I could not understand.';
      setMessages((msgs) => [...msgs, { role: 'ai', text: aiText }]);
      // Find a relevant product for the category
      const match = products.find(p => p.category.toLowerCase().includes(catName.toLowerCase()));
      if (match) {
        setMessages((msgs) => [...msgs, { role: 'ai', product: match }]);
      }
    } catch (err) {
      setError('Failed to connect to Gemini API.');
    }
    setLoading(false);
    setTimeout(() => chatEndRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
  };

  const handleWorkplan = async (goal) => {
    if (!apiKey.trim() || !goal.trim()) return;
    const prompt = `Generate a detailed weekly workout plan for the following fitness goal: ${goal}. Include recommended exercises, sets, reps, and suggest a relevant product from our store.`;
    setMessages((msgs) => [...msgs, { role: 'user', text: prompt }]);
    setLoading(true);
    setError('');
    setInput('');
    setShowWorkplanInput(false);
    setWorkplanGoal('');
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
                { text: prompt }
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

  const handleProductSuggestion = async (query) => {
    if (!query.trim()) return;
    setMessages((msgs) => [...msgs, { role: 'user', text: `Suggest a product for: ${query}` }]);
    setShowProductSuggestInput(false);
    setProductSuggestQuery('');
    // Improved keyword/category match with synonym mapping
    const q = query.toLowerCase();
    // Map common supplement/fitness goals to product keywords
    const keywordMap = {
      'mass gainer': ['mass', 'gainer', 'protein', 'whey', 'supplement', 'recovery'],
      'muscle gain': ['muscle', 'gain', 'protein', 'whey', 'creatine', 'supplement'],
      'weight loss': ['weight', 'loss', 'fat', 'burn', 'diet', 'apparel'],
      'pre workout': ['pre', 'workout', 'energy', 'boost', 'supplement'],
      'post workout': ['post', 'workout', 'recovery', 'protein', 'bcaa'],
      'protein': ['protein', 'whey', 'recovery'],
      'creatine': ['creatine', 'supplement'],
      'bcaa': ['bcaa', 'recovery', 'supplement'],
      'home workout': ['equipment', 'dumbbell', 'bench', 'kettlebell', 'resistance', 'yoga'],
      'yoga': ['yoga', 'mat', 'accessories'],
      'hydration': ['shaker', 'bottle', 'hydration'],
    };
    // Find mapped keywords or fallback to query words
    let searchWords = [q];
    Object.entries(keywordMap).forEach(([key, arr]) => {
      if (q.includes(key)) searchWords = arr;
    });
    // Search for any product matching any of the search words
    const matches = products.filter(p =>
      searchWords.some(word =>
        p.name.toLowerCase().includes(word) ||
        p.description.toLowerCase().includes(word) ||
        p.category.toLowerCase().includes(word)
      )
    );
    if (matches.length > 0) {
      const p = matches[0];
      // Send product data to Gemini for a real-time, personalized response
      const prompt = `A user is looking for: ${query}. Here is a product from our store you can recommend:\n\nName: ${p.name}\nCategory: ${p.category}\nPrice: ₹${p.price}\nDescription: ${p.description}\n\nPlease write a friendly, helpful product recommendation for this user, using the product details above. Format your answer with a heading, bullet points for features, and a short closing line.`;
      setLoading(true);
      setError('');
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
                  { text: prompt }
                ]
              }
            ]
          })
        });
        const data = await res.json();
        const aiText = data?.candidates?.[0]?.content?.parts?.[0]?.text || 'Sorry, I could not generate a recommendation.';
        setMessages((msgs) => [...msgs, {
          role: 'ai',
          text: aiText,
          product: {
            name: p.name,
            image: p.image,
            price: p.price,
            description: p.description,
            category: p.category
          }
        }]);
      } catch (err) {
        setError('Failed to connect to Gemini API.');
      }
      setLoading(false);
      setTimeout(() => chatEndRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
    } else {
      setMessages((msgs) => [...msgs, { role: 'ai', text: 'Sorry, I could not find a matching product for your requirement.' }]);
      setTimeout(() => chatEndRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
    }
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
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col items-center justify-center py-8 px-2 md:py-0 md:px-0 md:items-stretch md:justify-stretch">
      <div className="w-full md:max-w-none md:rounded-none md:shadow-none md:h-screen max-w-xl bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 flex flex-col h-[80vh] md:h-screen md:p-0 md:pt-8">
        <h1 className="text-3xl font-bold text-center mb-2 text-gray-900 dark:text-white">Chat With AI</h1>
        <p className="text-center text-gray-500 dark:text-gray-400 mb-4">Powered by Gemini 2.0 Flash API</p>
        {/* Category/feature buttons */}
        <div className="flex flex-wrap gap-3 justify-center mb-4">
          <button
            onClick={() => setShowWorkplanInput(true)}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold shadow hover:from-blue-700 hover:to-cyan-600 transition-all duration-200 disabled:opacity-60"
            disabled={loading || !apiKey}
          >
            Workplan Generator
          </button>
          <button
            onClick={() => setShowProductSuggestInput(true)}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-green-500 to-lime-500 text-white font-semibold shadow hover:from-green-600 hover:to-lime-600 transition-all duration-200 disabled:opacity-60"
            disabled={loading}
          >
            Product Suggestion
          </button>
          {categories.map(cat => (
            <button
              key={cat.name}
              onClick={() => handleCategory(cat.prompt, cat.name)}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-red-500 to-orange-500 text-white font-semibold shadow hover:from-red-600 hover:to-orange-600 transition-all duration-200 disabled:opacity-60"
              disabled={loading || !apiKey}
            >
              {cat.name}
            </button>
          ))}
        </div>
        {/* Workplan input modal */}
        {showWorkplanInput && (
          <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 w-full max-w-md mx-auto flex flex-col gap-4 relative">
              <button onClick={() => setShowWorkplanInput(false)} className="absolute top-2 right-2 p-2 bg-gray-100 dark:bg-gray-800 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-all" aria-label="Close">
                <svg xmlns='http://www.w3.org/2000/svg' className="h-6 w-6 text-gray-700 dark:text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
              <h2 className="text-2xl font-bold mb-2 text-center">Workplan Generator</h2>
              <input
                type="text"
                placeholder="Enter your fitness goal (e.g., muscle gain, weight loss, endurance)"
                className="p-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800"
                value={workplanGoal}
                onChange={e => setWorkplanGoal(e.target.value)}
                disabled={loading}
              />
              <button
                onClick={() => handleWorkplan(workplanGoal)}
                className="w-full py-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-xl font-bold text-lg shadow-lg hover:from-blue-700 hover:to-cyan-600 transition-all duration-300 disabled:opacity-60"
                disabled={loading || !workplanGoal.trim()}
              >
                Generate Workplan
              </button>
            </div>
          </div>
        )}
        {/* Product Suggestion input modal */}
        {showProductSuggestInput && (
          <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 w-full max-w-md mx-auto flex flex-col gap-4 relative">
              <button onClick={() => setShowProductSuggestInput(false)} className="absolute top-2 right-2 p-2 bg-gray-100 dark:bg-gray-800 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-all" aria-label="Close">
                <svg xmlns='http://www.w3.org/2000/svg' className="h-6 w-6 text-gray-700 dark:text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
              <h2 className="text-2xl font-bold mb-2 text-center">Product Suggestion</h2>
              <input
                type="text"
                placeholder="Describe your requirement (e.g., home workout, protein, yoga)"
                className="p-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800"
                value={productSuggestQuery}
                onChange={e => setProductSuggestQuery(e.target.value)}
                disabled={loading}
              />
              <button
                onClick={() => handleProductSuggestion(productSuggestQuery)}
                className="w-full py-3 bg-gradient-to-r from-green-500 to-lime-500 text-white rounded-xl font-bold text-lg shadow-lg hover:from-green-600 hover:to-lime-600 transition-all duration-300 disabled:opacity-60"
                disabled={loading || !productSuggestQuery.trim()}
              >
                Suggest Product
              </button>
            </div>
          </div>
        )}
        {!apiKey && (
          <div className="text-red-600 bg-red-100 border border-red-300 rounded-lg p-3 mb-4 text-center font-semibold">
            Gemini API key is missing. Please set <span className="font-mono">VITE_GEMINI_API_KEY</span> in your <span className="font-mono">.env</span> file and restart the server.
          </div>
        )}
        <div className="flex-1 overflow-y-auto bg-gray-100 dark:bg-gray-900 rounded-xl p-4 mb-4 md:mb-0 md:rounded-none">
          {messages.map((msg, i) => (
            <div key={i} className={`mb-3 flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] px-4 py-2 rounded-2xl shadow text-base whitespace-pre-line ${
                msg.role === 'user'
                  ? 'bg-gradient-to-r from-red-500 to-orange-500 text-white rounded-br-none'
                  : 'bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-bl-none border border-gray-200 dark:border-gray-700'
              }`}>
                {msg.product ? (
                  <>
                    <div className="flex flex-col items-center text-left mb-2">
                      <img src={msg.product.image} alt={msg.product.name} className="w-32 h-32 object-cover rounded-xl mb-2 border border-gray-200 dark:border-gray-700" />
                      <div className="font-bold text-lg text-green-700 dark:text-green-300 mb-1">{msg.product.name}</div>
                      <div className="text-gray-600 dark:text-gray-300 mb-1">{msg.product.category}</div>
                      <div className="text-xl font-bold text-orange-600 dark:text-orange-300 mb-2">₹{msg.product.price}</div>
                      <div className="text-gray-800 dark:text-gray-100 mb-2 text-sm">{msg.product.description}</div>
                    </div>
                    <div>{renderGeminiResponse(msg.text)}</div>
                  </>
                ) : msg.role === 'ai' ? renderGeminiResponse(msg.text) : msg.text}
              </div>
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>
        {error && <div className="text-red-500 text-center mb-2">{error}</div>}
        <form onSubmit={handleSend} className="flex gap-2 mt-auto md:p-8 md:pb-12 md:bg-white md:dark:bg-gray-800 md:rounded-none">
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
    </div>
  );
} 