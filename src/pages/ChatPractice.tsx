import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Mic, MicOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ChatMessage } from "@/components/chat/ChatMessage";
import { TypingIndicator } from "@/components/chat/TypingIndicator";

interface Message {
  id: string;
  content: string;
  isUser: boolean;
  correction?: {
    original?: string;
    better?: string;
    advanced?: string;
  };
  timestamp: string;
}

const initialMessages: Message[] = [
  {
    id: "1",
    content:
      "Hello! I'm your English Buddy. Let's practice together! How was your day?",
    isUser: false,
    timestamp: "10:00 AM",
  },
];

const sampleResponses = [
  {
    response:
      "That sounds great! When you're describing your activities, try using more descriptive language.",
    correction: {
      original: "I am very good in coding",
      better: "I am skilled at coding",
      advanced: "I have a strong proficiency in software development",
    },
  },
  {
    response:
      "Interesting! Here's a tip: Instead of 'did work', use 'completed' or 'accomplished' for a more professional tone.",
    correction: {
      original: "I did work on my project",
      better: "I worked on my project",
      advanced: "I made significant progress on my project",
    },
  },
  {
    response:
      "That's wonderful to hear! Remember, using past tense consistently makes your story flow better.",
  },
];

export default function ChatPractice() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: input,
      isUser: true,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const responseData =
        sampleResponses[Math.floor(Math.random() * sampleResponses.length)];
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: responseData.response,
        isUser: false,
        correction: responseData.correction,
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };
      setMessages((prev) => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      // Simulate voice input
      setTimeout(() => {
        setInput("I am very good in coding and I did work on my project");
        setIsRecording(false);
      }, 2000);
    }
  };

  return (
    <div className="flex flex-col h-screen">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-6 border-b border-border bg-background"
      >
        <h1 className="text-xl font-semibold text-foreground">
          Chat with English Buddy
        </h1>
        <p className="text-sm text-muted-foreground">
          Practice conversational English with instant corrections
        </p>
      </motion.div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
        {messages.map((message) => (
          <ChatMessage
            key={message.id}
            content={message.content}
            isUser={message.isUser}
            correction={message.correction}
            timestamp={message.timestamp}
          />
        ))}
        <AnimatePresence>{isTyping && <TypingIndicator />}</AnimatePresence>
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-4 border-t border-border bg-card"
      >
        <div className="flex gap-3 max-w-4xl mx-auto">
          <Button
            variant={isRecording ? "mic-active" : "outline"}
            size="icon"
            onClick={toggleRecording}
            className="shrink-0"
          >
            {isRecording ? (
              <MicOff className="w-4 h-4" />
            ) : (
              <Mic className="w-4 h-4" />
            )}
          </Button>
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Type your message or use the microphone..."
            className="flex-1"
          />
          <Button onClick={handleSend} disabled={!input.trim()}>
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
