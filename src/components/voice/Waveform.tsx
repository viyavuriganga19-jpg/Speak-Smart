import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface WaveformProps {
  isActive: boolean;
  className?: string;
}

export function Waveform({ isActive, className }: WaveformProps) {
  const bars = 12;

  return (
    <div className={cn("flex items-center justify-center gap-1 h-16", className)}>
      {Array.from({ length: bars }).map((_, i) => (
        <motion.div
          key={i}
          className="w-1 rounded-full bg-accent"
          initial={{ height: 8 }}
          animate={
            isActive
              ? {
                  height: [8, 32, 16, 48, 8, 24, 40, 12, 36, 20, 44, 8][i % 12],
                  transition: {
                    duration: 0.4,
                    repeat: Infinity,
                    repeatType: "reverse",
                    delay: i * 0.05,
                  },
                }
              : { height: 8 }
          }
        />
      ))}
    </div>
  );
}
