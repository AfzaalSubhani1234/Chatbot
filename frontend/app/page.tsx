'use client';

import axios from 'axios';
import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import './chat.css';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export default function Home() {
  const [message, setMessage] = useState<string>('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  const sendMessage = async () => {
    if (!message.trim() || loading) return;

    const userMessage = message;
    const history = [...messages];

    setMessages((prev) => [
      ...prev,
      { role: 'user', content: userMessage }
    ]);

    setMessage('');
    setLoading(true);

    try {
      const response = await axios.post(
        'http://127.0.0.1:8000/chat',
        {
          message: userMessage,
          history: history
        }
      );

      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: response.data.answer
        }
      ]);

    } catch (error) {
      console.log('Connection failed', error);

      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: 'Sorry, something went wrong. Please try again.'
        }
      ]);

    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="chat-container">

      {/* Header */}
      <header className="chat-header">
        <div className="logo">AI</div>

        <div>
          <h1 style={{ textAlign: 'center' }}>
    Astra Chatbot
  </h1>
         
        </div>
      </header>

      {/* Messages */}
      <section className="chat-messages">

        {messages.length === 0 && (
          <div className="welcome">
            <h2>How can I help you today?</h2>
            <p>Ask me anything!</p>
          </div>
        )}

        {messages.map((msg, index) => (
          <div
            key={index}
            className={`message-row ${msg.role}`}
          >
            <div className="message-avatar">
              {msg.role === 'user' ? 'YOU' : 'AI'}
            </div>

            <div className="message-content">
              {msg.role === 'user' ? (
                <p>{msg.content}</p>
              ) : (
                <ReactMarkdown>
                  {msg.content}
                </ReactMarkdown>
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="message-row assistant">
            <div className="message-avatar">AI</div>
            <div className="message-content">
              <p>AI is thinking...</p>
            </div>
          </div>
        )}

      </section>

      {/* Input */}
      <footer className="chat-footer">

        <div className="input-wrapper">

          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') sendMessage();
            }}
            placeholder="Message your AI assistant..."
          />

          <button
            onClick={sendMessage}
            disabled={loading || !message.trim()}
          >
            ↑
          </button>

        </div>

        <p className="footer-note">
          AI can make mistakes. Check important information.
        </p>

      </footer>

    </main>
  );
}

