import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mic, MicOff, RotateCcw, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Waveform } from "@/components/voice/Waveform";
import { CorrectionCard } from "@/components/voice/CorrectionCard";

type RecordingState = "idle" | "listening" | "processing" | "response";

const sampleResponse = {
  original: "I did my project on Java and it was very good",
  correct: "I worked on a Java project and it went well",
  advanced: "I developed a project using Java, which yielded excellent results",
  interviewReady:
    "I led the development of a Java-based application that achieved outstanding results",
};

export default function VoicePractice() {
  const [state, setState] = useState<RecordingState>("idle");
  const [showCorrection, setShowCorrection] = useState(false);

  const handleMicClick = () => {
    if (state === "idle") {
      setState("listening");
      // Simulate listening for 3 seconds
      setTimeout(() => {
        setState("processing");
        setTimeout(() => {
          setState("response");
          setShowCorrection(true);
        }, 1500);
      }, 3000);
    } else if (state === "listening") {
      setState("processing");
      setTimeout(() => {
        setState("response");
        setShowCorrection(true);
      }, 1500);
    }
  };

  const handleReset = () => {
    setState("idle");
    setShowCorrection(false);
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
          Voice Practice
        </h1>
        <p className="text-muted-foreground">
          Speak naturally and get instant feedback on your English
        </p>
      </motion.div>

      {/* Main Content */}
      <div className="flex flex-col items-center">
        {/* Status */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center mb-8"
        >
          <AnimatePresence mode="wait">
            <motion.p
              key={state}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="text-lg font-medium text-foreground"
            >
              {state === "idle" && "Tap the microphone to start speaking"}
              {state === "listening" && "Listening..."}
              {state === "processing" && "Analyzing your speech..."}
              {state === "response" && "Here's your feedback"}
            </motion.p>
          </AnimatePresence>
        </motion.div>

        {/* Waveform */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mb-8"
        >
          <Waveform isActive={state === "listening"} />
        </motion.div>

        {/* Mic Button */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="relative mb-8"
        >
          {state === "listening" && (
            <motion.div
              className="absolute inset-0 rounded-full bg-accent/30"
              animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          )}
          <Button
            variant={state === "listening" ? "mic-active" : "mic"}
            size="icon-xl"
            onClick={handleMicClick}
            disabled={state === "processing" || state === "response"}
          >
            {state === "listening" ? (
              <MicOff className="w-8 h-8" />
            ) : (
              <Mic className="w-8 h-8" />
            )}
          </Button>
        </motion.div>

        {/* Action Buttons */}
        {state === "response" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex gap-4 mb-8"
          >
            <Button variant="outline" onClick={handleReset}>
              <RotateCcw className="w-4 h-4 mr-2" />
              Try Again
            </Button>
            <Button variant="secondary">
              <Volume2 className="w-4 h-4 mr-2" />
              Listen to Correct
            </Button>
          </motion.div>
        )}

        {/* Correction Card */}
        <AnimatePresence>
          {showCorrection && (
            <CorrectionCard
              original={sampleResponse.original}
              correct={sampleResponse.correct}
              advanced={sampleResponse.advanced}
              interviewReady={sampleResponse.interviewReady}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
