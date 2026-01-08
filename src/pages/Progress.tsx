import { motion } from "framer-motion";
import {
  BarChart3,
  TrendingUp,
  Zap,
  Target,
  Clock,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { Progress as ProgressBar } from "@/components/ui/progress";

const stats = [
  {
    label: "Total Practice Sessions",
    value: "47",
    icon: Clock,
    change: "+12 this week",
    positive: true,
  },
  {
    label: "Words Practiced",
    value: "2,340",
    icon: CheckCircle2,
    change: "+450 this week",
    positive: true,
  },
  {
    label: "Average Score",
    value: "78%",
    icon: Target,
    change: "+5% improvement",
    positive: true,
  },
  {
    label: "Streak Days",
    value: "12",
    icon: Zap,
    change: "Keep it going!",
    positive: true,
  },
];

const skills = [
  { name: "Grammar Accuracy", score: 75, color: "bg-success" },
  { name: "Pronunciation", score: 68, color: "bg-accent" },
  { name: "Fluency", score: 72, color: "bg-primary" },
  { name: "Vocabulary", score: 80, color: "bg-warning" },
  { name: "Confidence", score: 65, color: "bg-accent" },
];

const recentMistakes = [
  {
    mistake: "Subject-verb agreement",
    example: '"The team are" → "The team is"',
    frequency: "High",
  },
  {
    mistake: "Article usage",
    example: '"I am engineer" → "I am an engineer"',
    frequency: "Medium",
  },
  {
    mistake: "Preposition placement",
    example: '"Good in coding" → "Good at coding"',
    frequency: "Medium",
  },
  {
    mistake: "Tense consistency",
    example: '"I work and completed" → "I worked and completed"',
    frequency: "Low",
  },
];

const weeklyActivity = [
  { day: "Mon", sessions: 3 },
  { day: "Tue", sessions: 5 },
  { day: "Wed", sessions: 2 },
  { day: "Thu", sessions: 4 },
  { day: "Fri", sessions: 6 },
  { day: "Sat", sessions: 3 },
  { day: "Sun", sessions: 4 },
];

export default function Progress() {
  return (
    <div className="p-8 max-w-6xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-2xl font-semibold text-foreground mb-2 flex items-center gap-3">
          <BarChart3 className="w-7 h-7 text-accent" />
          Your Progress
        </h1>
        <p className="text-muted-foreground">
          Track your English improvement over time
        </p>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
      >
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + index * 0.05 }}
            className="surface-elevated rounded-xl p-5"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                <stat.icon className="w-5 h-5 text-accent" />
              </div>
              <span className="text-sm text-muted-foreground">{stat.label}</span>
            </div>
            <p className="text-2xl font-bold text-foreground mb-1">{stat.value}</p>
            <p className="text-xs text-success flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              {stat.change}
            </p>
          </motion.div>
        ))}
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Skills Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="surface-elevated rounded-xl p-6"
        >
          <h3 className="font-semibold text-foreground mb-6">Skills Breakdown</h3>
          <div className="space-y-5">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + index * 0.05 }}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">{skill.name}</span>
                  <span className="text-sm font-semibold text-foreground">
                    {skill.score}%
                  </span>
                </div>
                <ProgressBar value={skill.score} className="h-2" />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Weekly Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="surface-elevated rounded-xl p-6"
        >
          <h3 className="font-semibold text-foreground mb-6">Weekly Activity</h3>
          <div className="flex items-end justify-between h-32 gap-2">
            {weeklyActivity.map((day, index) => (
              <motion.div
                key={day.day}
                initial={{ height: 0 }}
                animate={{ height: `${(day.sessions / 6) * 100}%` }}
                transition={{ delay: 0.5 + index * 0.05, type: "spring" }}
                className="flex-1 flex flex-col items-center gap-2"
              >
                <div
                  className="w-full rounded-t-md bg-accent"
                  style={{ height: `${(day.sessions / 6) * 100}%`, minHeight: 8 }}
                />
                <span className="text-xs text-muted-foreground">{day.day}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Common Mistakes */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="surface-elevated rounded-xl p-6"
      >
        <div className="flex items-center gap-2 mb-6">
          <AlertCircle className="w-5 h-5 text-warning" />
          <h3 className="font-semibold text-foreground">Common Mistakes to Work On</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {recentMistakes.map((item, index) => (
            <motion.div
              key={item.mistake}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + index * 0.05 }}
              className="p-4 rounded-lg bg-muted/50 border border-border"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-foreground">{item.mistake}</span>
                <span
                  className={`text-xs px-2 py-0.5 rounded-full ${
                    item.frequency === "High"
                      ? "bg-destructive/20 text-destructive"
                      : item.frequency === "Medium"
                      ? "bg-warning/20 text-warning"
                      : "bg-success/20 text-success"
                  }`}
                >
                  {item.frequency}
                </span>
              </div>
              <p className="text-sm font-mono text-muted-foreground">{item.example}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
