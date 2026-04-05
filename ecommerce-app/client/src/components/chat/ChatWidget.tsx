import React, { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { useChat } from '../../hooks/useChat';
import ChatWindow from './ChatWindow';

export default function ChatWidget() {
  const { user } = useAuth();
  const chat = useChat();
  const [subject, setSubject] = useState('');
  const [showStart, setShowStart] = useState(false);

  if (!user) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {chat.isOpen ? (
        <ChatWindow
          messages={chat.messages}
          onSend={chat.sendMessage}
          onClose={() => chat.closeChat()}
        />
      ) : showStart ? (
        <div className="bg-surface shadow-xl rounded-xl p-4 w-72">
          <h3 className="font-semibold mb-2">Start Support Chat</h3>
          <input
            className="w-full border rounded px-3 py-2 mb-2 text-sm"
            placeholder="What do you need help with?"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          />
          <div className="flex gap-2">
            <button
              onClick={() => { chat.startChat(subject || 'Support'); setShowStart(false); }}
              className="flex-1 bg-primary text-white rounded py-2 text-sm"
            >
              Start Chat
            </button>
            <button onClick={() => setShowStart(false)} className="px-3 text-sm opacity-60">
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setShowStart(true)}
          className="bg-primary text-white rounded-full w-14 h-14 flex items-center justify-center shadow-lg text-2xl hover:opacity-90"
          aria-label="Open support chat"
        >
          💬
        </button>
      )}
    </div>
  );
}
