import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Bot, User } from "lucide-react";

interface ChatMessageProps {
  content: string;
  isUser: boolean;
  correction?: {
    original?: string;
    better?: string;
    advanced?: string;
  };
  timestamp?: string;
}

export function ChatMessage({ content, isUser, correction, timestamp }: ChatMessageProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn("flex gap-3 mb-4", isUser ? "flex-row-reverse" : "flex-row")}
    >
      {/* Avatar */}
      <div
        className={cn(
          "w-8 h-8 rounded-full flex items-center justify-center shrink-0",
          isUser ? "bg-primary" : "bg-accent"
        )}
      >
        {isUser ? (
          <User className="w-4 h-4 text-primary-foreground" />
        ) : (
          <Bot className="w-4 h-4 text-accent-foreground" />
        )}
      </div>

      {/* Message Content */}
      <div className={cn("max-w-[75%]", isUser ? "items-end" : "items-start")}>
        <div
          className={cn(
            "rounded-2xl px-4 py-3",
            isUser
              ? "bg-primary text-primary-foreground rounded-br-md"
              : "bg-card border border-border text-foreground rounded-bl-md"
          )}
        >
          <p className="text-sm leading-relaxed">{content}</p>
        </div>

        {/* Correction Suggestions */}
        {correction && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="mt-2 space-y-2"
          >
            {correction.original && (
              <div className="text-xs text-muted-foreground px-2">
                <span className="font-medium">You said: </span>
                <span className="line-through">{correction.original}</span>
              </div>
            )}
            {correction.better && (
              <div className="bg-success/10 border border-success/20 rounded-lg px-3 py-2">
                <span className="text-xs font-medium text-success">Better: </span>
                <span className="text-xs text-foreground">{correction.better}</span>
              </div>
            )}
            {correction.advanced && (
              <div className="bg-accent/10 border border-accent/20 rounded-lg px-3 py-2">
                <span className="text-xs font-medium text-accent">Advanced: </span>
                <span className="text-xs text-foreground">{correction.advanced}</span>
              </div>
            )}
          </motion.div>
        )}

        {/* Timestamp */}
        {timestamp && (
          <p
            className={cn(
              "text-xs text-muted-foreground mt-1 px-1",
              isUser ? "text-right" : "text-left"
            )}
          >
            {timestamp}
          </p>
        )}
      </div>
    </motion.div>
  );
}
