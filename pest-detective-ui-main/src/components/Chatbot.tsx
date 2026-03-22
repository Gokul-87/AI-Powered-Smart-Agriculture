import React, { useState, useRef, useEffect } from "react";
import { MessageCircle, Send, X, Bot, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface Message {
  id: number;
  text: string;
  sender: "user" | "bot";
}

const QUICK_REPLIES = [
  "How to prevent aphids?",
  "Best organic pesticide?",
  "When to spray crops?",
];

const BOT_RESPONSES: Record<string, string> = {
  "how to prevent aphids?":
    "Introduce ladybugs as natural predators, use neem oil spray weekly, and plant companion herbs like basil and mint near your crops.",
  "best organic pesticide?":
    "Neem oil is excellent for most pests. You can also try a mix of garlic, chili, and soap spray for soft-bodied insects.",
  "when to spray crops?":
    "Early morning or late evening is best — avoid spraying in direct sunlight. Spray every 7–10 days during pest season.",
};

const Chatbot: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      text: "Hi! I'm your crop assistant 🌱 Ask me anything about pest management.",
      sender: "bot",
    },
  ]);
  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = { id: Date.now(), text, sender: "user" };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    setTimeout(() => {
      const key = text.toLowerCase().trim();
      const reply =
        BOT_RESPONSES[key] ||
        "Thanks for your question! In a full version, I'd connect to an AI backend for detailed answers. Try one of the suggested questions for a demo response.";
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, text: reply, sender: "bot" },
      ]);
    }, 600);
  };

  return (
    <>
      {/* Toggle */}
      <button
        onClick={() => setOpen(!open)}
        className={cn(
          "fixed bottom-6 right-6 z-50 rounded-full p-4 shadow-lg transition-all duration-300 active:scale-95",
          open
            ? "bg-foreground text-primary-foreground"
            : "bg-primary text-primary-foreground hover:shadow-xl hover:shadow-primary/30"
        )}
        aria-label="Toggle chat"
      >
        {open ? <X size={22} /> : <MessageCircle size={22} />}
      </button>

      {/* Panel */}
      {open && (
        <div className="animate-fade-up fixed bottom-24 right-6 z-50 flex h-[26rem] w-80 flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl sm:w-96">
          {/* Header */}
          <div className="flex items-center gap-2 bg-primary px-4 py-3 text-primary-foreground">
            <Bot size={20} />
            <span className="font-semibold">Crop Assistant</span>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={cn(
                  "flex items-end gap-2",
                  msg.sender === "user" ? "flex-row-reverse" : ""
                )}
              >
                <div
                  className={cn(
                    "flex h-7 w-7 shrink-0 items-center justify-center rounded-full",
                    msg.sender === "bot"
                      ? "bg-leaf-light text-primary"
                      : "bg-secondary text-muted-foreground"
                  )}
                >
                  {msg.sender === "bot" ? <Bot size={14} /> : <User size={14} />}
                </div>
                <div
                  className={cn(
                    "max-w-[75%] rounded-xl px-3 py-2 text-sm leading-relaxed",
                    msg.sender === "bot"
                      ? "bg-secondary text-secondary-foreground"
                      : "bg-primary text-primary-foreground"
                  )}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={endRef} />
          </div>

          {/* Quick replies */}
          <div className="flex flex-wrap gap-1.5 px-4 pb-2">
            {QUICK_REPLIES.map((q) => (
              <button
                key={q}
                onClick={() => sendMessage(q)}
                className="rounded-full border border-border bg-secondary/60 px-2.5 py-1 text-xs font-medium text-secondary-foreground transition-colors hover:bg-secondary active:scale-95"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex items-center gap-2 border-t border-border px-3 py-2"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about pest control…"
              className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
            <Button type="submit" size="icon" variant="ghost" className="shrink-0">
              <Send size={16} />
            </Button>
          </form>
        </div>
      )}
    </>
  );
};

export default Chatbot;
