import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Target,
  Mic,
  MicOff,
  SkipForward,
  RotateCcw,
  Briefcase,
  Code,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { CorrectionCard } from "@/components/voice/CorrectionCard";
import { Waveform } from "@/components/voice/Waveform";

type QuestionCategory = "hr" | "technical" | "project";

interface Question {
  id: string;
  category: QuestionCategory;
  question: string;
}

const questions: Question[] = [
  {
    id: "1",
    category: "hr",
    question: "Tell me about yourself and your background.",
  },
  {
    id: "2",
    category: "technical",
    question: "Explain the difference between REST and GraphQL APIs.",
  },
  {
    id: "3",
    category: "project",
    question: "Describe your most challenging project and how you handled it.",
  },
  {
    id: "4",
    category: "hr",
    question: "Where do you see yourself in five years?",
  },
  {
    id: "5",
    category: "technical",
    question: "What is your approach to debugging complex issues?",
  },
];

const categoryInfo = {
  hr: { icon: User, label: "HR Question", color: "text-accent" },
  technical: { icon: Code, label: "Technical", color: "text-success" },
  project: { icon: Briefcase, label: "Project", color: "text-warning" },
};

const sampleResponse = {
  original: "I am a developer and I have done many projects in college",
  correct: "I am a software developer with experience from various academic projects",
  advanced: "I am a software developer who has completed numerous projects during my academic career",
  interviewReady: "I am a dedicated software developer with hands-on experience from multiple academic projects, specializing in full-stack development",
};

export default function InterviewPractice() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<QuestionCategory | "all">("all");
  const [isRecording, setIsRecording] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);

  const filteredQuestions =
    selectedCategory === "all"
      ? questions
      : questions.filter((q) => q.category === selectedCategory);

  const question = filteredQuestions[currentQuestion % filteredQuestions.length];
  const CategoryIcon = categoryInfo[question.category].icon;

  const handleRecord = () => {
    if (!isRecording) {
      setIsRecording(true);
      setShowFeedback(false);
      // Simulate recording for 3 seconds
      setTimeout(() => {
        setIsRecording(false);
        setShowFeedback(true);
      }, 3000);
    } else {
      setIsRecording(false);
      setShowFeedback(true);
    }
  };

  const nextQuestion = () => {
    setCurrentQuestion((prev) => prev + 1);
    setShowFeedback(false);
    setIsRecording(false);
  };

  const resetQuestion = () => {
    setShowFeedback(false);
    setIsRecording(false);
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-2xl font-semibold text-foreground mb-2 flex items-center gap-3">
          <Target className="w-7 h-7 text-accent" />
          Interview Practice
        </h1>
        <p className="text-muted-foreground">
          Practice answering interview questions with professional English feedback
        </p>
      </motion.div>

      {/* Category Filter */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="flex flex-wrap gap-2 mb-8"
      >
        <Button
          variant={selectedCategory === "all" ? "default" : "outline"}
          size="sm"
          onClick={() => setSelectedCategory("all")}
        >
          All Questions
        </Button>
        {(Object.keys(categoryInfo) as QuestionCategory[]).map((cat) => {
          const info = categoryInfo[cat];
          return (
            <Button
              key={cat}
              variant={selectedCategory === cat ? "default" : "outline"}
              size="sm"
              onClick={() => {
                setSelectedCategory(cat);
                setCurrentQuestion(0);
              }}
              className="capitalize"
            >
              <info.icon className="w-4 h-4 mr-1" />
              {info.label}
            </Button>
          );
        })}
      </motion.div>

      {/* Question Card */}
      <motion.div
        key={question.id}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="surface-elevated rounded-xl p-8 mb-8"
      >
        <div className="flex items-center gap-2 mb-4">
          <CategoryIcon className={`w-5 h-5 ${categoryInfo[question.category].color}`} />
          <span className={`text-sm font-medium ${categoryInfo[question.category].color}`}>
            {categoryInfo[question.category].label}
          </span>
          <span className="text-sm text-muted-foreground ml-auto">
            Question {(currentQuestion % filteredQuestions.length) + 1} of {filteredQuestions.length}
          </span>
        </div>

        <h2 className="text-xl font-medium text-foreground leading-relaxed">
          {question.question}
        </h2>
      </motion.div>

      {/* Recording UI */}
      <div className="flex flex-col items-center mb-8">
        <Waveform isActive={isRecording} className="mb-6" />

        <motion.div className="relative mb-6">
          {isRecording && (
            <motion.div
              className="absolute inset-0 rounded-full bg-accent/30"
              animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          )}
          <Button
            variant={isRecording ? "mic-active" : "mic"}
            size="icon-xl"
            onClick={handleRecord}
          >
            {isRecording ? (
              <MicOff className="w-8 h-8" />
            ) : (
              <Mic className="w-8 h-8" />
            )}
          </Button>
        </motion.div>

        <p className="text-sm text-muted-foreground mb-4">
          {isRecording ? "Recording... Tap to stop" : "Tap to answer"}
        </p>

        <div className="flex gap-3">
          {showFeedback && (
            <Button variant="outline" onClick={resetQuestion}>
              <RotateCcw className="w-4 h-4 mr-2" />
              Try Again
            </Button>
          )}
          <Button variant="secondary" onClick={nextQuestion}>
            <SkipForward className="w-4 h-4 mr-2" />
            Next Question
          </Button>
        </div>
      </div>

      {/* Feedback */}
      <AnimatePresence>
        {showFeedback && (
          <CorrectionCard
            original={sampleResponse.original}
            correct={sampleResponse.correct}
            advanced={sampleResponse.advanced}
            interviewReady={sampleResponse.interviewReady}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
