import React, { useState } from 'react';
import { MessageCircle, Send, Search, MoreVertical, Check, CheckCheck } from 'lucide-react';
import { useApp } from '../App';

const ChatPage = () => {
  const { theme } = useApp();
  const [selectedChat, setSelectedChat] = useState(null);
  const [message, setMessage] = useState('');

  const chats = [
    {
      id: 1,
      name: 'Elite Motors',
      avatar: 'https://images.unsplash.com/photo-1675186914580-94356f7c012c?w=100',
      lastMessage: 'Igen, a Midnight Sport Coupe még elérhető!',
      time: '2 perce',
      unread: 2,
      online: true
    },
    {
      id: 2,
      name: 'Premium Auto',
      avatar: 'https://images.unsplash.com/photo-1650213236604-6dd826c965c0?w=100',
      lastMessage: 'Köszönjük az érdeklődést!',
      time: '1 órája',
      unread: 0,
      online: true
    },
    {
      id: 3,
      name: 'Parts Master',
      avatar: 'https://images.unsplash.com/photo-1758518731468-98e90ffd7430?w=100',
      lastMessage: 'A szállítás 2-3 munkanap.',
      time: 'tegnap',
      unread: 0,
      online: false
    },
    {
      id: 4,
      name: 'Nordic Home',
      avatar: 'https://images.unsplash.com/photo-1675186914580-94356f7c012c?w=100',
      lastMessage: 'Természetesen, küldöm a részleteket.',
      time: 'hétfő',
      unread: 0,
      online: false
    }
  ];

  const messages = [
    { id: 1, text: 'Szia! Érdekelne a Midnight Sport Coupe.', sent: true, time: '10:30', read: true },
    { id: 2, text: 'Szia! Igen, a Midnight Sport Coupe még elérhető!', sent: false, time: '10:32' },
    { id: 3, text: 'Mikor tudnám megnézni?', sent: true, time: '10:33', read: true },
    { id: 4, text: 'Holnap 14:00-kor megfelelne?', sent: false, time: '10:35' },
  ];

  if (selectedChat) {
    const chat = chats.find(c => c.id === selectedChat);
    return (
      <div data-testid="chat-conversation" className="flex flex-col h-[calc(100vh-180px)]">
        {/* Chat Header */}
        <div className="px-5 py-4 glass-light border-b border-[var(--border-color)] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setSelectedChat(null)}
              className="p-2 -ml-2 rounded-xl hover:bg-[var(--bg-elevated)] transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <div className="relative">
              <img src={chat.avatar} alt={chat.name} className="w-10 h-10 rounded-full object-cover" />
              {chat.online && (
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-[var(--bg-card)]" />
              )}
            </div>
            <div>
              <h3 className="font-semibold text-[var(--text-primary)]">{chat.name}</h3>
              <p className="text-xs text-green-500">{chat.online ? 'Online' : 'Offline'}</p>
            </div>
          </div>
          <button className="p-2 rounded-xl hover:bg-[var(--bg-elevated)] transition-colors">
            <MoreVertical className="w-5 h-5 text-[var(--text-secondary)]" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.sent ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] px-4 py-3 rounded-2xl ${
                msg.sent 
                  ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-br-md' 
                  : 'bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-primary)] rounded-bl-md'
              }`}>
                <p className="text-sm">{msg.text}</p>
                <div className={`flex items-center justify-end gap-1 mt-1 ${msg.sent ? 'text-white/70' : 'text-[var(--text-muted)]'}`}>
                  <span className="text-[10px]">{msg.time}</span>
                  {msg.sent && (
                    msg.read ? <CheckCheck className="w-3 h-3" /> : <Check className="w-3 h-3" />
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="px-5 py-4 glass-light border-t border-[var(--border-color)]">
          <div className="flex items-center gap-3">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Üzenet írása..."
              className="search-input flex-1 px-4 py-3 rounded-xl focus:outline-none"
            />
            <button className="btn-gradient p-3 rounded-xl">
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div data-testid="chat-page" className="px-5 py-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)] mb-1">Üzenetek</h1>
          <p className="text-[var(--text-muted)] text-sm">Beszélgess az eladókkal</p>
        </div>
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center shadow-lg shadow-orange-500/30">
          <MessageCircle className="w-6 h-6 text-white" />
        </div>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--text-muted)]" />
        <input
          type="text"
          placeholder="Keresés az üzenetekben..."
          className="search-input w-full pl-12 pr-4 py-3 rounded-xl focus:outline-none"
        />
      </div>

      {/* Chat List */}
      <div className="space-y-3">
        {chats.map((chat, index) => (
          <button
            key={chat.id}
            data-testid={`chat-item-${chat.id}`}
            onClick={() => setSelectedChat(chat.id)}
            className="w-full glass-light rounded-2xl p-4 flex items-center gap-4 hover:border-[var(--accent-orange)] transition-all opacity-0 animate-slide-up text-left"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="relative">
              <img src={chat.avatar} alt={chat.name} className="w-14 h-14 rounded-full object-cover" />
              {chat.online && (
                <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 rounded-full border-2 border-[var(--bg-card)]" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-semibold text-[var(--text-primary)]">{chat.name}</h3>
                <span className="text-xs text-[var(--text-muted)]">{chat.time}</span>
              </div>
              <p className="text-sm text-[var(--text-secondary)] truncate">{chat.lastMessage}</p>
            </div>
            {chat.unread > 0 && (
              <div className="w-6 h-6 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 flex items-center justify-center">
                <span className="text-xs font-bold text-white">{chat.unread}</span>
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ChatPage;