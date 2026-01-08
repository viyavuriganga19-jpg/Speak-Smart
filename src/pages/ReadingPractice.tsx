import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, Mic, MicOff, RotateCcw, CheckCircle2, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

const passages = [
  {
    id: 1,
    title: "Professional Introduction",
    text: "I have extensive experience in backend development using Node.js and Python. Throughout my career, I have successfully implemented scalable solutions that improved system performance by forty percent. I am passionate about writing clean, maintainable code.",
    level: "Intermediate",
  },
  {
    id: 2,
    title: "Project Description",
    text: "During my final year project, I developed a real-time web application using React and Firebase. The application featured user authentication, real-time database synchronization, and responsive design principles.",
    level: "Advanced",
  },
];

interface FeedbackItem {
  type: "success" | "warning";
  word: string;
  suggestion: string;
}

const sampleFeedback: FeedbackItem[] = [
  {
    type: "warning",
    word: "extensive",
    suggestion: "Pause slightly before this word for better emphasis",
  },
  {
    type: "success",
    word: "scalable solutions",
    suggestion: "Great pronunciation and natural flow!",
  },
  {
    type: "warning",
    word: "forty percent",
    suggestion: "Say 'forty' more clearly - sounds like 'farty'",
  },
];

export default function ReadingPractice() {
  const [selectedPassage, setSelectedPassage] = useState(passages[0]);
  const [isReading, setIsReading] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [currentWordIndex, setCurrentWordIndex] = useState(-1);

  const words = selectedPassage.text.split(" ");

  const startReading = () => {
    setIsReading(true);
    setShowFeedback(false);
    setCurrentWordIndex(0);

    // Simulate word highlighting
    const interval = setInterval(() => {
      setCurrentWordIndex((prev) => {
        if (prev >= words.length - 1) {
          clearInterval(interval);
          setIsReading(false);
          setShowFeedback(true);
          return -1;
        }
        return prev + 1;
      });
    }, 300);
  };

  const stopReading = () => {
    setIsReading(false);
    setShowFeedback(true);
    setCurrentWordIndex(-1);
  };

  const reset = () => {
    setIsReading(false);
    setShowFeedback(false);
    setCurrentWordIndex(-1);
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-2xl font-semibold text-foreground mb-2">
          Reading Practice
        </h1>
        <p className="text-muted-foreground">
          Read aloud and improve your pronunciation and flow
        </p>
      </motion.div>

      {/* Passage Selection */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="flex gap-3 mb-6"
      >
        {passages.map((passage) => (
          <Button
            key={passage.id}
            variant={selectedPassage.id === passage.id ? "default" : "outline"}
            onClick={() => {
              setSelectedPassage(passage);
              reset();
            }}
            className="flex items-center gap-2"
          >
            <BookOpen className="w-4 h-4" />
            {passage.title}
          </Button>
        ))}
      </motion.div>

      {/* Reading Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="surface-elevated rounded-xl p-8 mb-6"
      >
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-medium text-muted-foreground">
            Level: {selectedPassage.level}
          </span>
          <span className="text-sm text-muted-foreground font-mono">
            {words.length} words
          </span>
        </div>

        <p className="text-lg leading-relaxed text-foreground">
          {words.map((word, index) => (
            <span
              key={index}
              className={`transition-all duration-150 ${
                index === currentWordIndex
                  ? "bg-accent text-accent-foreground px-1 rounded"
                  : index < currentWordIndex
                  ? "text-muted-foreground"
                  : ""
              }`}
            >
              {word}{" "}
            </span>
          ))}
        </p>
      </motion.div>

      {/* Controls */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="flex justify-center gap-4 mb-8"
      >
        {!isReading ? (
          <Button onClick={startReading} size="lg" variant="accent">
            <Mic className="w-5 h-5 mr-2" />
            Start Reading
          </Button>
        ) : (
          <Button onClick={stopReading} size="lg" variant="destructive">
            <MicOff className="w-5 h-5 mr-2" />
            Stop
          </Button>
        )}
        {showFeedback && (
          <Button onClick={reset} variant="outline" size="lg">
            <RotateCcw className="w-4 h-4 mr-2" />
            Try Again
          </Button>
        )}
      </motion.div>

      {/* Feedback */}
      <AnimatePresence>
        {showFeedback && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="surface-elevated rounded-xl p-6"
          >
            <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-success" />
              Reading Feedback
            </h3>

            <div className="space-y-3">
              {sampleFeedback.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`p-4 rounded-lg border ${
                    item.type === "success"
                      ? "bg-success/10 border-success/20"
                      : "bg-warning/10 border-warning/20"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {item.type === "success" ? (
                      <CheckCircle2 className="w-5 h-5 text-success shrink-0 mt-0.5" />
                    ) : (
                      <AlertTriangle className="w-5 h-5 text-warning shrink-0 mt-0.5" />
                    )}
                    <div>
                      <p className="font-mono text-sm font-medium text-foreground mb-1">
                        "{item.word}"
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {item.suggestion}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
