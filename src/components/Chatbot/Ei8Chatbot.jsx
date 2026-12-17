import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  MessageSquare,
  X,
  Minus,
  Send,
  RotateCcw,
  Trash2,
  Copy,
  Check,
  Sparkles,
  RefreshCw,
  Square,
  AlertCircle,
  ArrowUpRight,
} from 'lucide-react';
import MarkdownMessage from './MarkdownMessage';

const STORAGE_KEY = 'ei8_chat_history_v1';
const MAX_INPUT_LENGTH = 2000;

const WELCOME_GREETING =
  "Hello! I'm Ei8's AI assistant. Whether you want to explore our solutions, understand what we do, or simply ask me anything, I'm here to help.";

const SUGGESTED_PROMPTS = [
  {
    label: "Explore Ei8's Services",
    prompt: "What services and capabilities does Ei8 offer?",
  },
  {
    label: 'What Industries Do We Serve?',
    prompt: 'What industries does Ei8 serve and how do you help them?',
  },
  {
    label: 'How Can Ei8 Help My Business?',
    prompt: 'How can Ei8 help my business with data analytics, automation, or AI?',
  },
  {
    label: 'Ask Me Anything',
    prompt: 'Explain how modern Generative AI and RAG systems work in simple terms.',
  },
];

function formatTime(isoString) {
  try {
    return new Date(isoString).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '';
  }
}

function loadStoredMessages() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

const Ei8Chatbot = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState(loadStoredMessages);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [copiedId, setCopiedId] = useState(null);

  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);
  const abortControllerRef = useRef(null);

  // Persist messages across route navigation / soft reloads
  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-30)));
    } catch {
      // Ignore storage quota errors
    }
  }, [messages]);

  // Auto-scroll to latest message
  useEffect(() => {
    if (isOpen && !isMinimized) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading, isOpen, isMinimized]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen && !isMinimized) {
      const timer = setTimeout(() => textareaRef.current?.focus(), 160);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [isOpen, isMinimized]);

  // Auto-resize textarea
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 120)}px`;
  }, [input]);

  const sendConversation = useCallback(
    async (conversationHistory) => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      const controller = new AbortController();
      abortControllerRef.current = controller;

      setIsLoading(true);
      setError('');

      try {
        const payload = {
          messages: conversationHistory.map((m) => ({
            role: m.role,
            content: m.content,
          })),
          currentPath: location.pathname,
        };

        const response = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
          signal: controller.signal,
        });

        const data = await response.json().catch(() => ({}));

        if (!response.ok) {
          throw new Error(
            data.error ||
              'The AI service is temporarily unavailable. Please try again or email sales@ei8.in.'
          );
        }

        const aiMessage = {
          id: `ai-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          role: 'assistant',
          content: data.reply,
          sources: Array.isArray(data.sources) ? data.sources : [],
          timestamp: new Date().toISOString(),
        };

        setMessages((prev) => [...prev, aiMessage]);
      } catch (err) {
        if (err.name === 'AbortError') {
          return;
        }
        setError(
          err.message ||
            'Unable to reach the AI assistant right now. Please try again or contact sales@ei8.in.'
        );
      } finally {
        if (abortControllerRef.current === controller) {
          abortControllerRef.current = null;
        }
        setIsLoading(false);
      }
    },
    [location.pathname]
  );

  const handleSend = useCallback(
    (overrideText) => {
      const text = (typeof overrideText === 'string' ? overrideText : input).trim();
      if (!text || isLoading) return;

      const userMessage = {
        id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        role: 'user',
        content: text.slice(0, MAX_INPUT_LENGTH),
        timestamp: new Date().toISOString(),
      };

      const nextHistory = [...messages, userMessage];
      setMessages(nextHistory);
      if (typeof overrideText !== 'string') {
        setInput('');
      }
      sendConversation(nextHistory);
    },
    [input, isLoading, messages, sendConversation]
  );

  const handleRegenerate = useCallback(() => {
    if (isLoading || messages.length === 0) return;

    // Find the last user message and resend up to that point
    let lastUserIndex = -1;
    for (let i = messages.length - 1; i >= 0; i -= 1) {
      if (messages[i].role === 'user') {
        lastUserIndex = i;
        break;
      }
    }
    if (lastUserIndex === -1) return;

    const baseHistory = messages.slice(0, lastUserIndex + 1);
    setMessages(baseHistory);
    sendConversation(baseHistory);
  }, [isLoading, messages, sendConversation]);

  const handleCancelRequest = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    handleCancelRequest();
    setMessages([]);
    setError('');
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const handleCopy = async (id, content) => {
    try {
      await navigator.clipboard.writeText(content);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleOpen = () => {
    setIsOpen(true);
    setIsMinimized(false);
  };

  const lastAssistantId = [...messages]
    .reverse()
    .find((m) => m.role === 'assistant')?.id;

  return (
    <>
      {/* Chat Window */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="Ei8 AI Assistant"
          className={`fixed z-50 transition-all duration-300 ease-out ${
            isMinimized
              ? 'bottom-5 right-5 w-[300px] sm:w-[340px]'
              : 'inset-x-3 bottom-3 sm:inset-x-auto sm:bottom-5 sm:right-5 sm:w-[410px] md:w-[430px]'
          }`}
        >
          <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white/90 backdrop-blur-xl shadow-2xl shadow-slate-900/15">
            {/* Header */}
            <div className="relative flex items-center justify-between px-4 py-3.5 bg-gradient-to-r from-brand-dark via-blue-900 to-blue-700 text-white">
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-white/10 border border-white/20 backdrop-blur-sm">
                  <Sparkles className="w-4 h-4 text-brand-mint" />
                  <span
                    className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-brand-accent ring-2 ring-blue-900"
                    title="Online"
                  />
                </div>
                <div className="min-w-0">
                  <h2 className="font-display text-sm font-semibold tracking-tight truncate">
                    Ei8 AI Assistant
                  </h2>
                  <p className="text-[11px] text-blue-100/85 truncate">
                    Ei8 Solutions &amp; General AI
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                {messages.length > 0 && (
                  <button
                    type="button"
                    onClick={handleClearChat}
                    title="New chat / Clear conversation"
                    aria-label="Clear conversation"
                    className="p-1.5 rounded-lg text-blue-100 hover:text-white hover:bg-white/10 transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsMinimized((v) => !v)}
                  title={isMinimized ? 'Restore chat' : 'Minimize chat'}
                  aria-label={isMinimized ? 'Restore chat' : 'Minimize chat'}
                  className="p-1.5 rounded-lg text-blue-100 hover:text-white hover:bg-white/10 transition"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  title="Close chat"
                  aria-label="Close chat"
                  className="p-1.5 rounded-lg text-blue-100 hover:text-white hover:bg-white/10 transition"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Body (hidden when minimized) */}
            {!isMinimized && (
              <>
                <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 h-[min(64vh,460px)] sm:h-[440px] bg-gradient-to-b from-slate-50/70 to-white/70">
                  {messages.length === 0 ? (
                    /* Welcome Screen */
                    <div className="flex flex-col justify-between h-full space-y-5 py-1">
                      <div className="space-y-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-xs font-medium text-blue-700">
                          <span className="w-1.5 h-1.5 rounded-full bg-brand-accent animate-pulse" />
                          Powered by Ei8 Intelligence
                        </div>

                        <div className="rounded-2xl rounded-tl-sm bg-white/90 border border-slate-200/80 p-4 shadow-sm">
                          <p className="text-sm text-slate-700 leading-relaxed">
                            {WELCOME_GREETING}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 px-1">
                          Suggested Prompts
                        </p>
                        <div className="grid grid-cols-1 gap-2">
                          {SUGGESTED_PROMPTS.map((item) => (
                            <button
                              key={item.label}
                              type="button"
                              onClick={() => handleSend(item.prompt)}
                              className="group flex items-center justify-between text-left px-3.5 py-2.5 rounded-xl bg-white/90 hover:bg-blue-50/80 border border-slate-200/80 hover:border-blue-300 text-sm font-medium text-slate-700 hover:text-blue-700 transition shadow-xs"
                            >
                              <span>{item.label}</span>
                              <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* Messages */
                    messages.map((msg) => {
                      const isUser = msg.role === 'user';
                      const isLatestAi = !isUser && msg.id === lastAssistantId;

                      return (
                        <div
                          key={msg.id}
                          className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                        >
                          <div
                            className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 shadow-sm ${
                              isUser
                                ? 'bg-blue-600 text-white rounded-br-sm'
                                : 'bg-white/95 border border-slate-200/80 text-slate-800 rounded-bl-sm'
                            }`}
                          >
                            {isUser ? (
                              <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">
                                {msg.content}
                              </p>
                            ) : (
                              <MarkdownMessage content={msg.content} />
                            )}

                            {/* Verified Ei8 source pills */}
                            {!isUser && msg.sources && msg.sources.length > 0 && (
                              <div className="mt-2.5 pt-2 border-t border-slate-100 flex flex-wrap gap-1.5">
                                {msg.sources.slice(0, 3).map((src) => (
                                  <button
                                    key={src.route + src.title}
                                    type="button"
                                    onClick={() => navigate(src.route)}
                                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-blue-50 hover:bg-blue-100 text-[11px] font-medium text-blue-700 transition"
                                  >
                                    <span>{src.route}</span>
                                    <ArrowUpRight className="w-3 h-3" />
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>

                          {/* Timestamp + AI actions */}
                          <div
                            className={`mt-1 flex items-center gap-2 px-1 text-[10px] text-slate-400 ${
                              isUser ? 'flex-row-reverse' : 'flex-row'
                            }`}
                          >
                            <span>{formatTime(msg.timestamp)}</span>

                            {!isUser && (
                              <div className="flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => handleCopy(msg.id, msg.content)}
                                  className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded hover:bg-slate-200/60 text-slate-500 hover:text-slate-700 transition"
                                  title="Copy response"
                                  aria-label="Copy response"
                                >
                                  {copiedId === msg.id ? (
                                    <>
                                      <Check className="w-3 h-3 text-brand-accent-2" />
                                      <span className="text-brand-accent-2">Copied</span>
                                    </>
                                  ) : (
                                    <>
                                      <Copy className="w-3 h-3" />
                                      <span>Copy</span>
                                    </>
                                  )}
                                </button>

                                {isLatestAi && !isLoading && (
                                  <button
                                    type="button"
                                    onClick={handleRegenerate}
                                    className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded hover:bg-slate-200/60 text-slate-500 hover:text-slate-700 transition"
                                    title="Regenerate response"
                                    aria-label="Regenerate response"
                                  >
                                    <RefreshCw className="w-3 h-3" />
                                    <span>Regenerate</span>
                                  </button>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })
                  )}

                  {/* Typing indicator */}
                  {isLoading && (
                    <div className="flex items-start">
                      <div className="rounded-2xl rounded-bl-sm bg-white/95 border border-slate-200/80 px-4 py-3 shadow-sm">
                        <div className="flex items-center gap-1.5" aria-label="AI is typing">
                          <span className="w-2 h-2 rounded-full bg-blue-500 animate-bounce [animation-delay:-0.3s]" />
                          <span className="w-2 h-2 rounded-full bg-blue-500 animate-bounce [animation-delay:-0.15s]" />
                          <span className="w-2 h-2 rounded-full bg-brand-accent animate-bounce" />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Error Banner */}
                  {error && (
                    <div
                      role="alert"
                      className="flex items-start justify-between gap-2 rounded-xl border border-red-200 bg-red-50/95 p-3 text-xs text-red-700"
                    >
                      <div className="flex items-start gap-2">
                        <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                        <span>{error}</span>
                      </div>
                      {messages.some((m) => m.role === 'user') && !isLoading && (
                        <button
                          type="button"
                          onClick={handleRegenerate}
                          className="inline-flex items-center gap-1 font-semibold text-red-800 hover:underline flex-shrink-0"
                        >
                          <RotateCcw className="w-3 h-3" />
                          Retry
                        </button>
                      )}
                    </div>
                  )}

                  <div ref={messagesEndRef} />
                </div>

                {/* Input Footer */}
                <div className="border-t border-slate-200/80 bg-white/90 p-3">
                  <div className="flex items-end gap-2 rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:bg-white transition">
                    <textarea
                      ref={textareaRef}
                      rows={1}
                      value={input}
                      maxLength={MAX_INPUT_LENGTH}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={handleKeyDown}
                      placeholder="Ask about Ei8 or anything else..."
                      aria-label="Message Ei8 AI Assistant"
                      className="flex-1 resize-none bg-transparent text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none max-h-[120px] py-1"
                    />

                    {isLoading ? (
                      <button
                        type="button"
                        onClick={handleCancelRequest}
                        title="Stop generating"
                        aria-label="Stop generating"
                        className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-700 transition"
                      >
                        <Square className="w-3.5 h-3.5 fill-current" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleSend()}
                        disabled={!input.trim()}
                        title="Send message (Enter)"
                        aria-label="Send message"
                        className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white transition shadow-sm"
                      >
                        <Send className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  <div className="mt-1.5 flex items-center justify-between px-1 text-[10px] text-slate-400">
                    <span>Enter to send · Shift+Enter for new line</span>
                    {input.length > MAX_INPUT_LENGTH * 0.8 && (
                      <span>
                        {input.length}/{MAX_INPUT_LENGTH}
                      </span>
                    )}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Floating Launcher Button */}
      {!isOpen && (
        <button
          type="button"
          onClick={handleOpen}
          aria-label="Open Ei8 AI Assistant"
          data-testid="ei8-chatbot-launcher"
          className="fixed bottom-5 right-5 z-50 group flex items-center gap-2.5 rounded-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-4 py-3.5 shadow-xl shadow-blue-900/25 transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-500/30"
        >
          <span className="relative flex h-5 w-5 items-center justify-center">
            <MessageSquare className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-brand-accent ring-2 ring-blue-600 animate-pulse" />
          </span>
          <span className="hidden sm:inline font-display text-sm font-semibold tracking-tight pr-0.5">
            Ask Ei8 AI
          </span>
        </button>
      )}
    </>
  );
};

export default Ei8Chatbot;
