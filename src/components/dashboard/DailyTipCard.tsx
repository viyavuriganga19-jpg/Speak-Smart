import { motion } from "framer-motion";
import { Lightbulb, RefreshCw } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const tips = [
  {
    tip: "Use 'I would like to' instead of 'I want' in professional settings.",
    example: "I would like to discuss the project timeline.",
  },
  {
    tip: "Replace 'very good' with stronger adjectives like 'excellent' or 'outstanding'.",
    example: "The results were outstanding.",
  },
  {
    tip: "Start answers with action verbs: 'Led', 'Developed', 'Implemented'.",
    example: "I led a team of five developers on this project.",
  },
  {
    tip: "Use 'In addition' or 'Furthermore' instead of 'Also' for formal writing.",
    example: "Furthermore, I have experience in cloud computing.",
  },
  {
    tip: "Replace 'I think' with 'I believe' or 'In my view' for more confidence.",
    example: "In my view, this approach is more efficient.",
  },
];

export function DailyTipCard() {
  const [currentTip, setCurrentTip] = useState(0);

  const nextTip = () => {
    setCurrentTip((prev) => (prev + 1) % tips.length);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="surface-elevated p-6 rounded-xl"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-warning/20 flex items-center justify-center">
            <Lightbulb className="w-4 h-4 text-warning" />
          </div>
          <h3 className="font-semibold text-foreground">Daily English Tip</h3>
        </div>
        <Button variant="ghost" size="icon" onClick={nextTip} className="h-8 w-8">
          <RefreshCw className="w-4 h-4" />
        </Button>
      </div>
      
      <motion.div
        key={currentTip}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
      >
        <p className="text-foreground mb-3">{tips[currentTip].tip}</p>
        <div className="bg-muted rounded-lg p-3 font-mono text-sm">
          <span className="text-muted-foreground">Example: </span>
          <span className="text-accent">{tips[currentTip].example}</span>
        </div>
      </motion.div>
    </motion.div>
  );
}
