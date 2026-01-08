import { motion } from "framer-motion";
import { TrendingUp, Zap, AlertCircle } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const stats = [
  {
    label: "Fluency Level",
    value: 72,
    icon: TrendingUp,
    color: "text-success",
    bgColor: "bg-success/20",
  },
  {
    label: "Confidence Score",
    value: 65,
    icon: Zap,
    color: "text-accent",
    bgColor: "bg-accent/20",
  },
];

const commonMistakes = [
  "Subject-verb agreement",
  "Article usage (a/an/the)",
  "Preposition placement",
];

export function ProgressSnapshot() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="surface-elevated p-6 rounded-xl"
    >
      <h3 className="font-semibold text-foreground mb-4">Your Progress</h3>
      
      <div className="space-y-4 mb-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 + index * 0.1 }}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className={`w-6 h-6 rounded flex items-center justify-center ${stat.bgColor}`}>
                  <stat.icon className={`w-3.5 h-3.5 ${stat.color}`} />
                </div>
                <span className="text-sm text-muted-foreground">{stat.label}</span>
              </div>
              <span className="text-sm font-semibold text-foreground">{stat.value}%</span>
            </div>
            <Progress value={stat.value} className="h-2" />
          </motion.div>
        ))}
      </div>

      <div className="border-t border-border pt-4">
        <div className="flex items-center gap-2 mb-3">
          <AlertCircle className="w-4 h-4 text-warning" />
          <span className="text-sm font-medium text-foreground">Common Mistakes</span>
        </div>
        <ul className="space-y-2">
          {commonMistakes.map((mistake, index) => (
            <motion.li
              key={mistake}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 + index * 0.1 }}
              className="text-sm text-muted-foreground flex items-center gap-2"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-warning" />
              {mistake}
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}
