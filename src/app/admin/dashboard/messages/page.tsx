"use client";

import { useEffect, useState } from "react";
import { FiMail, FiTrash2, FiCheckCircle, FiInbox } from "react-icons/fi";

interface Message {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

export default function MessagesPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | "unread">("all");
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);

  useEffect(() => {
    fetchMessages();
  }, [filter]);

  const fetchMessages = async () => {
    try {
      const token = localStorage.getItem("adminToken");
      if (!token) {
        setLoading(false);
        return;
      }
      const url =
        filter === "unread"
          ? "/api/admin/contact?unread=true"
          : "/api/admin/contact";
      const response = await fetch(url, {
        headers: { Authorization: `Bearer ${token}` },
      }).catch(() => ({ json: () => ({ data: [] }) }));

      const data = await response.json();
      setMessages(data.data || []);
    } catch (error) {
      console.error("Error fetching messages:", error);
      setMessages([]);
    } finally {
      setLoading(false);
    }
  };

  const handleMarkAsRead = async (id: string) => {
    try {
      const token = localStorage.getItem("adminToken");
      await fetch("/api/admin/contact", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ id, isRead: true }),
      });
      fetchMessages();
      if (selectedMessage?.id === id) {
        setSelectedMessage({ ...selectedMessage, is_read: true });
      }
    } catch (error) {
      console.error("Error marking as read:", error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this message?")) return;

    try {
      const token = localStorage.getItem("adminToken");
      await fetch(`/api/admin/contact?id=${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchMessages();
      if (selectedMessage?.id === id) {
        setSelectedMessage(null);
      }
    } catch (error) {
      console.error("Error deleting message:", error);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-zinc-900 dark:border-white"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">
            Messages
          </h1>
          <p className="text-zinc-600 dark:text-zinc-400 mt-1">
            View contact form submissions
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setFilter("all")}
            className={`px-4 py-2 rounded-lg transition-colors ${
              filter === "all"
                ? "bg-zinc-900 dark:bg-white text-white dark:text-zinc-900"
                : "bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700"
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter("unread")}
            className={`px-4 py-2 rounded-lg transition-colors ${
              filter === "unread"
                ? "bg-zinc-900 dark:bg-white text-white dark:text-zinc-900"
                : "bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700"
            }`}
          >
            Unread
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
          <div className="p-4 border-b border-zinc-200 dark:border-zinc-800">
            <h2 className="font-semibold text-zinc-900 dark:text-white flex items-center gap-2">
              <FiInbox />
              Inbox ({messages.length})
            </h2>
          </div>
          <div className="divide-y divide-zinc-200 dark:divide-zinc-800 max-h-150 overflow-y-auto">
            {messages.map((msg) => (
              <div
                key={msg.id}
                onClick={() => setSelectedMessage(msg)}
                className={`p-4 cursor-pointer hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors ${
                  selectedMessage?.id === msg.id
                    ? "bg-zinc-100 dark:bg-zinc-800 border-l-4 border-zinc-900 dark:border-white"
                    : ""
                }`}
              >
                <div className="flex justify-between items-start mb-1">
                  <p className="font-medium text-zinc-900 dark:text-white truncate flex-1">
                    {msg.name}
                  </p>
                  {!msg.is_read && (
                    <span className="w-2 h-2 bg-zinc-900 dark:bg-white rounded-full shrink-0 ml-2" />
                  )}
                </div>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 truncate">
                  {msg.subject}
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-500 mt-1">
                  {formatDate(msg.created_at)}
                </p>
              </div>
            ))}
            {messages.length === 0 && (
              <div className="p-8 text-center text-zinc-500 dark:text-zinc-400">
                <FiMail className="mx-auto mb-2 text-2xl" />
                <p>No messages yet</p>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-2 bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800">
          {selectedMessage ? (
            <div className="p-6">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-xl font-semibold text-zinc-900 dark:text-white">
                    {selectedMessage.subject}
                  </h3>
                  <div className="flex items-center gap-2 mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                    <FiMail />
                    <span>{selectedMessage.name}</span>
                    <span className="text-zinc-400">•</span>
                    <span>{selectedMessage.email}</span>
                  </div>
                  <p className="text-sm text-zinc-500 dark:text-zinc-500 mt-1">
                    {formatDate(selectedMessage.created_at)}
                  </p>
                </div>
                <div className="flex gap-2">
                  {!selectedMessage.is_read && (
                    <button
                      onClick={() => handleMarkAsRead(selectedMessage.id)}
                      className="flex items-center gap-1 px-3 py-2 text-sm text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition-colors"
                    >
                      <FiCheckCircle />
                      Mark Read
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(selectedMessage.id)}
                    className="flex items-center gap-1 px-3 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                  >
                    <FiTrash2 />
                    Delete
                  </button>
                </div>
              </div>
              <div className="prose max-w-none">
                <p className="text-zinc-700 dark:text-zinc-300 whitespace-pre-wrap">
                  {selectedMessage.message}
                </p>
              </div>
              <div className="mt-6 pt-6 border-t border-zinc-200 dark:border-zinc-800">
                <a
                  href={`mailto:${selectedMessage.email}?subject=Re: ${selectedMessage.subject}`}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-lg hover:bg-zinc-800 dark:hover:bg-zinc-100 transition-colors"
                >
                  <FiMail />
                  Reply
                </a>
              </div>
            </div>
          ) : (
            <div className="p-12 text-center text-zinc-500 dark:text-zinc-400">
              <FiMail className="mx-auto mb-4 text-4xl" />
              <p>Select a message to view</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
