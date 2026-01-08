import { motion } from "framer-motion";
import { Mic, MessageSquare, BookOpen, Target } from "lucide-react";
import { QuickActionCard } from "@/components/dashboard/QuickActionCard";
import { DailyTipCard } from "@/components/dashboard/DailyTipCard";
import { ProgressSnapshot } from "@/components/dashboard/ProgressSnapshot";
import { useAuth } from "@/contexts/AuthContext";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

const quickActions = [
  {
    icon: Mic,
    title: "Talk Now",
    description: "Practice speaking and get instant feedback",
    path: "/voice",
    variant: "primary" as const,
  },
  {
    icon: MessageSquare,
    title: "Chat Practice",
    description: "Have a conversation with your English buddy",
    path: "/chat",
    variant: "secondary" as const,
  },
  {
    icon: BookOpen,
    title: "Read & Improve",
    description: "Practice reading and pronunciation",
    path: "/reading",
    variant: "secondary" as const,
  },
  {
    icon: Target,
    title: "Mock Interview",
    description: "Prepare for professional interviews",
    path: "/interview",
    variant: "accent" as const,
  },
];

export default function Dashboard() {
  const { user } = useAuth();

  const { data: profile } = useQuery({
    queryKey: ["profile", user?.id],
    queryFn: async () => {
      if (!user?.id) return null;
      const { data } = await supabase
        .from("profiles")
        .select("full_name")
        .eq("user_id", user.id)
        .maybeSingle();
      return data;
    },
    enabled: !!user?.id,
  });

  const displayName = profile?.full_name || user?.email?.split("@")[0] || "there";

  return (
    <div className="p-8 max-w-6xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-2xl font-semibold text-foreground mb-2">
          Welcome back, {displayName}
        </h1>
        <p className="text-muted-foreground">
          Ready to improve your English today?
        </p>
      </motion.div>

      {/* Quick Actions */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="mb-8"
      >
        <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wide mb-4">
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action, index) => (
            <motion.div
              key={action.path}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.05 }}
            >
              <QuickActionCard {...action} />
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Bottom Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DailyTipCard />
        <ProgressSnapshot />
      </div>
    </div>
  );
}
