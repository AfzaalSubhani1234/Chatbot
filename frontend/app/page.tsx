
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

  const sendMessage = async () => {

    if (!message.trim()) return;

    const userMessage = message;

    setMessages((prev) => [
      ...prev,
      { role: 'user', content: userMessage }
    ]);

    setMessage('');

    try {

      const response = await axios.post(
        'http://127.0.0.1:8000/chat',
        {
          message: userMessage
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

      <input
        type="text"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Enter your message"
      />

      <button onClick={sendMessage}>
        Send Message
      </button>
    </>
  );
}
