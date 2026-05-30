import { useEffect, useRef, useState } from "react";
import { fetchBotReply } from "../services/chatApi";

const STORAGE_KEY = "agency-chat-history";

const initialBotMessage = {
  sender: "bot",
  text: "Hi! 👋 I'm the AI Chat Agency assistant. Ask me about our services, pricing, or WhatsApp automation."
};

const quickReplies = ["What are your prices?", "WhatsApp integration", "Book a consultation"];

function getBotReply(input) {
  const normalized = input.toLowerCase();
  if (normalized.includes("price") || normalized.includes("cost")) {
    return "Our plans start at ₹9,999/month. Growth plan with WhatsApp + AI is ₹19,999/month. Want a custom quote?";
  }
  if (normalized.includes("whatsapp")) {
    return "We set up Meta WhatsApp Business Cloud API with automated replies, lead follow-ups, and broadcast campaigns.";
  }
  if (normalized.includes("book") || normalized.includes("consult")) {
    return "Share your details on our Contact page — we'll reach out on WhatsApp within 24 hours!";
  }
  return "Thanks for reaching out! Visit our Services page or fill the contact form to get started.";
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([initialBotMessage]);
  const [isSending, setIsSending] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        setMessages(parsed);
      }
    } catch {
      setMessages([initialBotMessage]);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isSending]);

  const sendMessage = async (text) => {
    const trimmed = text.trim();
    if (isSending || !trimmed) return;

    const userMessage = { sender: "user", text: trimmed };
    setIsSending(true);
    setMessages((prev) => [...prev, userMessage]);
    setInput("");

    const history = [...messages, userMessage].map((m) => ({
      role: m.sender === "user" ? "user" : "assistant",
      content: m.text
    }));

    try {
      const replyText = await fetchBotReply({ message: trimmed, history });
      setMessages((prev) => [...prev, { sender: "bot", text: replyText }]);
    } catch {
      setMessages((prev) => [...prev, { sender: "bot", text: getBotReply(trimmed) }]);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section className="chat-widget">
      {isOpen ? (
        <div className="chat-panel">
          <div className="chat-header">
            <div>
              <strong>AI Assistant</strong>
              <span className="chat-status">Online</span>
            </div>
            <button className="chat-close" onClick={() => setIsOpen(false)} aria-label="Close chat">
              ×
            </button>
          </div>

          <div className="chat-messages">
            {messages.map((message, index) => (
              <div key={`${message.sender}-${index}`} className={`msg ${message.sender}`}>
                {message.text}
              </div>
            ))}
            {isSending ? <div className="msg bot typing">Typing...</div> : null}
            <div ref={messagesEndRef} />
          </div>

          <div className="quick-replies">
            {quickReplies.map((reply) => (
              <button key={reply} onClick={() => sendMessage(reply)} disabled={isSending}>
                {reply}
              </button>
            ))}
          </div>

          <div className="chat-input-row">
            <input
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") sendMessage(input);
              }}
              placeholder="Ask anything..."
              disabled={isSending}
            />
            <button onClick={() => sendMessage(input)} disabled={isSending}>
              Send
            </button>
          </div>
        </div>
      ) : null}

      <button className="chat-toggle" onClick={() => setIsOpen((prev) => !prev)}>
        {isOpen ? "Minimize" : "💬 Chat with us"}
      </button>
    </section>
  );
}
