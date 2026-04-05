import React, { useState, useRef, useEffect } from 'react';
import type { ChatMessage } from '@shared/types/chat.types';
import { useAuth } from '../../hooks/useAuth';

interface Props {
  messages: ChatMessage[];
  onSend: (msg: string) => void;
  onClose: (rating?: number) => void;
}

export default function ChatWindow({ messages, onSend, onClose }: Props) {
  const { user } = useAuth();
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    onSend(input.trim());
    setInput('');
  };

  return (
    <div className="bg-surface shadow-xl rounded-xl w-80 flex flex-col" style={{ height: 420 }}>
      <div className="bg-primary text-white px-4 py-3 rounded-t-xl flex justify-between items-center">
        <span className="font-semibold">Support Chat</span>
        <button onClick={() => onClose()} aria-label="Close chat" className="hover:opacity-70">✕</button>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.senderId === user?.id ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[70%] px-3 py-2 rounded-xl text-sm ${
                msg.senderId === user?.id
                  ? 'bg-primary text-white'
                  : 'bg-white border text-text'
              }`}
            >
              {msg.message}
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      <div className="p-3 border-t flex gap-2">
        <input
          className="flex-1 border rounded-lg px-3 py-2 text-sm"
          placeholder="Type a message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
        />
        <button
          onClick={handleSend}
          className="bg-primary text-white px-3 py-2 rounded-lg text-sm"
          aria-label="Send message"
        >
          Send
        </button>
      </div>
    </div>
  );
}
