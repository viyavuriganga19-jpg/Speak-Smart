import { useState } from "react";
import { motion } from "framer-motion";
import { Settings as SettingsIcon, Volume2, Gauge, Target, Moon } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export default function Settings() {
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [speechSpeed, setSpeechSpeed] = useState([1]);
  const [correctionLevel, setCorrectionLevel] = useState("medium");
  const [interviewFocus, setInterviewFocus] = useState("both");
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className="p-8 max-w-2xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-2xl font-semibold text-foreground mb-2 flex items-center gap-3">
          <SettingsIcon className="w-7 h-7 text-accent" />
          Settings
        </h1>
        <p className="text-muted-foreground">
          Customize your learning experience
        </p>
      </motion.div>

      <div className="space-y-6">
        {/* Voice Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="surface-elevated rounded-xl p-6"
        >
          <div className="flex items-center gap-3 mb-6">
            <Volume2 className="w-5 h-5 text-accent" />
            <h3 className="font-semibold text-foreground">Voice Settings</h3>
          </div>

          <div className="space-y-6">
            {/* Voice On/Off */}
            <div className="flex items-center justify-between">
              <div>
                <Label className="text-foreground">Voice Feedback</Label>
                <p className="text-sm text-muted-foreground">
                  Enable AI voice responses
                </p>
              </div>
              <Switch checked={voiceEnabled} onCheckedChange={setVoiceEnabled} />
            </div>

            {/* Speech Speed */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <Label className="text-foreground">Speech Speed</Label>
                <span className="text-sm font-mono text-muted-foreground">
                  {speechSpeed[0]}x
                </span>
              </div>
              <Slider
                value={speechSpeed}
                onValueChange={setSpeechSpeed}
                min={0.5}
                max={2}
                step={0.1}
                className="w-full"
              />
              <div className="flex justify-between mt-1">
                <span className="text-xs text-muted-foreground">Slow</span>
                <span className="text-xs text-muted-foreground">Fast</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Correction Level */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="surface-elevated rounded-xl p-6"
        >
          <div className="flex items-center gap-3 mb-6">
            <Gauge className="w-5 h-5 text-accent" />
            <h3 className="font-semibold text-foreground">Correction Level</h3>
          </div>

          <RadioGroup value={correctionLevel} onValueChange={setCorrectionLevel}>
            <div className="grid grid-cols-3 gap-3">
              {[
                { value: "low", label: "Low", desc: "Major errors only" },
                { value: "medium", label: "Medium", desc: "Balanced feedback" },
                { value: "high", label: "High", desc: "All improvements" },
              ].map((level) => (
                <label
                  key={level.value}
                  className={`flex flex-col items-center p-4 rounded-lg border cursor-pointer transition-all ${
                    correctionLevel === level.value
                      ? "border-accent bg-accent/10"
                      : "border-border hover:border-accent/50"
                  }`}
                >
                  <RadioGroupItem value={level.value} className="sr-only" />
                  <span className="font-medium text-foreground">{level.label}</span>
                  <span className="text-xs text-muted-foreground text-center mt-1">
                    {level.desc}
                  </span>
                </label>
              ))}
            </div>
          </RadioGroup>
        </motion.div>

        {/* Interview Focus */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="surface-elevated rounded-xl p-6"
        >
          <div className="flex items-center gap-3 mb-6">
            <Target className="w-5 h-5 text-accent" />
            <h3 className="font-semibold text-foreground">Interview Focus</h3>
          </div>

          <RadioGroup value={interviewFocus} onValueChange={setInterviewFocus}>
            <div className="grid grid-cols-3 gap-3">
              {[
                { value: "hr", label: "HR", desc: "Behavioral questions" },
                { value: "technical", label: "Technical", desc: "Coding & concepts" },
                { value: "both", label: "Both", desc: "Complete preparation" },
              ].map((focus) => (
                <label
                  key={focus.value}
                  className={`flex flex-col items-center p-4 rounded-lg border cursor-pointer transition-all ${
                    interviewFocus === focus.value
                      ? "border-accent bg-accent/10"
                      : "border-border hover:border-accent/50"
                  }`}
                >
                  <RadioGroupItem value={focus.value} className="sr-only" />
                  <span className="font-medium text-foreground">{focus.label}</span>
                  <span className="text-xs text-muted-foreground text-center mt-1">
                    {focus.desc}
                  </span>
                </label>
              ))}
            </div>
          </RadioGroup>
        </motion.div>

        {/* Appearance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="surface-elevated rounded-xl p-6"
        >
          <div className="flex items-center gap-3 mb-6">
            <Moon className="w-5 h-5 text-accent" />
            <h3 className="font-semibold text-foreground">Appearance</h3>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label className="text-foreground">Dark Mode</Label>
              <p className="text-sm text-muted-foreground">
                Switch to dark theme
              </p>
            </div>
            <Switch checked={darkMode} onCheckedChange={setDarkMode} />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
