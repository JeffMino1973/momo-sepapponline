import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, Heart, Star, Zap } from "lucide-react";
import { motion } from "framer-motion";

export default function MotivationCard({ tasks }) {
  const completedTasks = tasks.filter(t => t.status === 'completed').length;
  const totalTasks = tasks.length;
  
  const motivationalMessages = [
    {
      message: "You're doing amazing! Every task completed is a step closer to your dreams! 🌟",
      condition: () => completedTasks > 0,
      icon: Star,
      gradient: "from-yellow-400 to-orange-500"
    },
    {
      message: "Ready to conquer the world? Your first task is waiting for your magic touch! ✨",
      condition: () => totalTasks > 0 && completedTasks === 0,
      icon: Zap,
      gradient: "from-purple-400 to-pink-500"
    },
    {
      message: "Wow! You're unstoppable! Look at all these completed tasks! 🚀",
      condition: () => completedTasks >= 3,
      icon: Heart,
      gradient: "from-green-400 to-blue-500"
    },
    {
      message: "Time to start your journey! Create your first task and let's make magic happen! 🎯",
      condition: () => totalTasks === 0,
      icon: Sparkles,
      gradient: "from-blue-400 to-purple-500"
    }
  ];

  const currentMessage = motivationalMessages.find(msg => msg.condition()) || motivationalMessages[0];

  const completionPercentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Card className={`shadow-xl border-0 bg-gradient-to-br ${currentMessage.gradient} text-white overflow-hidden`}>
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-12 -translate-x-12"></div>
        
        <CardHeader className="relative">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <currentMessage.icon className="w-6 h-6 text-white" />
            </div>
            <div>
              <CardTitle className="text-white text-xl font-bold">Daily Motivation</CardTitle>
              <p className="text-white/80 text-sm">Keep pushing forward!</p>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="relative">
          <p className="text-lg font-medium mb-4 leading-relaxed">
            {currentMessage.message}
          </p>
          
          {totalTasks > 0 && (
            <div className="bg-white/20 rounded-lg p-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">Progress Today</span>
                <span className="text-sm font-bold">{completionPercentage}%</span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-2">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${completionPercentage}%` }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className="bg-white h-2 rounded-full shadow-sm"
                />
              </div>
              <p className="text-xs mt-2 text-white/80">
                {completedTasks} of {totalTasks} tasks completed
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}