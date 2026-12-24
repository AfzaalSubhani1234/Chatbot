
'use client';

import axios from 'axios';
import { useState } from 'react';
import ReactMarkdown from 'react-markdown';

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

    // Save current conversation history
    const history = [...messages];

    // Display user message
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

      // Display AI response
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
    <>
      <h1>My AI Chatbot</h1>

      {messages.map((msg, index) => (
        <div key={index}>

          <h3>
            {msg.role === 'user' ? 'You' : 'AI Assistant'}
          </h3>

          {msg.role === 'user' ? (
            <p>{msg.content}</p>
          ) : (
            <ReactMarkdown>{msg.content}</ReactMarkdown>
          )}

        </div>
      ))}

      {loading && <p>AI is thinking...</p>}

      <input
        type="text"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') sendMessage();
        }}
        placeholder="Enter your message"
      />

      <button onClick={sendMessage} disabled={loading}>
        {loading ? 'Thinking...' : 'Send Message'}
      </button>
    </>
  );
}
