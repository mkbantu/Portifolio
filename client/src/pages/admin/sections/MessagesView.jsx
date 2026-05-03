import { useState, useEffect } from 'react';
import {
  TrashIcon,
  CheckIcon,
  EnvelopeIcon,
  EnvelopeOpenIcon,
  ChevronDownIcon,
  ChevronUpIcon
} from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';
import api from '../../../api/axios';

function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

export default function MessagesView() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    setLoading(true);
    try {
      const res = await api.get('/contact');
      setMessages(res.data);
    } catch (err) {
      toast.error('Failed to load messages.');
    } finally {
      setLoading(false);
    }
  };

  const handleMarkRead = async (id) => {
    try {
      const res = await api.put(`/contact/${id}/read`);
      setMessages((prev) => prev.map((m) => (m._id === id ? res.data : m)));
      toast.success('Marked as read.');
    } catch (err) {
      toast.error('Failed to mark as read.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this message?')) return;
    try {
      await api.delete(`/contact/${id}`);
      setMessages((prev) => prev.filter((m) => m._id !== id));
      toast.success('Message deleted.');
    } catch (err) {
      toast.error('Failed to delete message.');
    }
  };

  const toggleExpand = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const unreadCount = messages.filter((m) => !m.read).length;

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="w-8 h-8 border-4 border-blue border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <h2 className="text-2xl font-bold text-white">Messages</h2>
        {unreadCount > 0 && (
          <span className="bg-blue text-white text-xs font-bold px-2.5 py-1 rounded-full">
            {unreadCount} unread
          </span>
        )}
      </div>

      {messages.length === 0 ? (
        <div className="bg-dark-card border border-dark-border rounded-xl p-12 text-center">
          <EnvelopeIcon className="w-12 h-12 text-gray-600 mx-auto mb-3" />
          <p className="text-gray-500">No messages yet.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {messages.map((msg) => (
            <div
              key={msg._id}
              className={`bg-dark-card border rounded-xl overflow-hidden transition-all duration-200 ${
                !msg.read ? 'border-blue/40' : 'border-dark-border'
              }`}
            >
              {/* Header */}
              <div
                className="flex items-center gap-4 p-4 cursor-pointer hover:bg-dark/30 transition-colors"
                onClick={() => toggleExpand(msg._id)}
              >
                <div className="flex-shrink-0">
                  {msg.read ? (
                    <EnvelopeOpenIcon className="w-5 h-5 text-gray-500" />
                  ) : (
                    <EnvelopeIcon className="w-5 h-5 text-blue" />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className={`font-semibold text-sm ${!msg.read ? 'text-white' : 'text-gray-300'}`}>
                      {msg.name}
                    </span>
                    {!msg.read && (
                      <span className="w-2 h-2 bg-blue rounded-full flex-shrink-0" />
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <span className="truncate">{msg.email}</span>
                    {msg.subject && (
                      <>
                        <span>&middot;</span>
                        <span className="truncate text-gray-400">{msg.subject}</span>
                      </>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-3 flex-shrink-0">
                  <span className="text-xs text-gray-600 hidden sm:block">
                    {formatDate(msg.createdAt)}
                  </span>
                  {expandedId === msg._id ? (
                    <ChevronUpIcon className="w-4 h-4 text-gray-500" />
                  ) : (
                    <ChevronDownIcon className="w-4 h-4 text-gray-500" />
                  )}
                </div>
              </div>

              {/* Expanded Content */}
              {expandedId === msg._id && (
                <div className="border-t border-dark-border px-4 pb-4 pt-3">
                  <p className="text-gray-300 text-sm leading-relaxed mb-4 bg-dark rounded-lg p-4 whitespace-pre-wrap">
                    {msg.message}
                  </p>
                  <div className="flex items-center gap-3">
                    <a
                      href={`mailto:${msg.email}?subject=Re: ${msg.subject || 'Your message'}`}
                      className="btn-primary text-sm py-1.5 px-3"
                    >
                      Reply
                    </a>
                    {!msg.read && (
                      <button
                        onClick={() => handleMarkRead(msg._id)}
                        className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-green-400 border border-dark-border hover:border-green-400/50 rounded-lg px-3 py-1.5 transition-all"
                      >
                        <CheckIcon className="w-4 h-4" />
                        Mark Read
                      </button>
                    )}
                    <button
                      onClick={() => handleDelete(msg._id)}
                      className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-red-400 border border-dark-border hover:border-red-400/50 rounded-lg px-3 py-1.5 transition-all ml-auto"
                    >
                      <TrashIcon className="w-4 h-4" />
                      Delete
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
