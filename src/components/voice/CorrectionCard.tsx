import { motion } from "framer-motion";
import { CheckCircle2, Sparkles, Target } from "lucide-react";

interface CorrectionCardProps {
  original: string;
  correct: string;
  advanced: string;
  interviewReady: string;
}

export function CorrectionCard({
  original,
  correct,
  advanced,
  interviewReady,
}: CorrectionCardProps) {
  const suggestions = [
    {
      icon: CheckCircle2,
      label: "Correct Version",
      text: correct,
      color: "text-success",
      bgColor: "bg-success/10",
      borderColor: "border-success/20",
    },
    {
      icon: Sparkles,
      label: "Advanced Version",
      text: advanced,
      color: "text-accent",
      bgColor: "bg-accent/10",
      borderColor: "border-accent/20",
    },
    {
      icon: Target,
      label: "Interview Ready",
      text: interviewReady,
      color: "text-primary",
      bgColor: "bg-primary/10",
      borderColor: "border-primary/20",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="surface-elevated rounded-xl p-6 max-w-2xl mx-auto"
    >
      <div className="mb-4">
        <span className="text-sm text-muted-foreground">You said:</span>
        <p className="text-foreground font-medium mt-1 p-3 bg-muted rounded-lg font-mono text-sm">
          "{original}"
        </p>
      </div>

      <div className="space-y-3">
        {suggestions.map((suggestion, index) => (
          <motion.div
            key={suggestion.label}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`p-4 rounded-lg border ${suggestion.bgColor} ${suggestion.borderColor}`}
          >
            <div className="flex items-center gap-2 mb-2">
              <suggestion.icon className={`w-4 h-4 ${suggestion.color}`} />
              <span className={`text-sm font-medium ${suggestion.color}`}>
                {suggestion.label}
              </span>
            </div>
            <p className="text-foreground font-mono text-sm">"{suggestion.text}"</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
