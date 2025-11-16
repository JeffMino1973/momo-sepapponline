import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trophy, Target, Zap, Star, Crown, Medal } from "lucide-react";
import { motion } from "framer-motion";

export default function AchievementBadges({ stats }) {
  const achievements = [
    {
      title: "First Step",
      description: "Complete your first task",
      icon: Target,
      earned: stats.completedTasks >= 1,
      color: "from-blue-400 to-blue-600",
      emoji: "🎯"
    },
    {
      title: "Getting Started",
      description: "Complete 3 tasks",
      icon: Star,
      earned: stats.completedTasks >= 3,
      color: "from-yellow-400 to-orange-500",
      emoji: "⭐"
    },
    {
      title: "On Fire",
      description: "Complete 5 tasks",
      icon: Zap,
      earned: stats.completedTasks >= 5,
      color: "from-orange-400 to-red-500",
      emoji: "🔥"
    },
    {
      title: "Achiever",
      description: "Complete 10 tasks",
      icon: Trophy,
      earned: stats.completedTasks >= 10,
      color: "from-purple-400 to-pink-500",
      emoji: "🏆"
    },
    {
      title: "Perfectionist",
      description: "80% completion rate",
      icon: Crown,
      earned: stats.completionRate >= 80,
      color: "from-green-400 to-emerald-500",
      emoji: "👑"
    },
    {
      title: "Streak Master",
      description: "7-day streak",
      icon: Medal,
      earned: stats.currentStreak >= 7,
      color: "from-indigo-400 to-purple-500",
      emoji: "🏅"
    }
  ];

  const earnedCount = achievements.filter(a => a.earned).length;

  return (
    <Card className="shadow-xl bg-white/80 backdrop-blur-sm border-0">
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle className="text-xl font-bold text-gray-800">Achievements</CardTitle>
          <div className="text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
            {earnedCount} of {achievements.length} earned
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`relative overflow-hidden rounded-xl border-2 transition-all duration-300 ${
                achievement.earned
                  ? `bg-gradient-to-br ${achievement.color} text-white border-transparent shadow-lg hover:shadow-xl`
                  : 'bg-gray-50 text-gray-400 border-gray-200 hover:bg-gray-100'
              }`}
            >
              <div className="p-4 text-center">
                <div className="text-3xl mb-2">
                  {achievement.earned ? achievement.emoji : '🔒'}
                </div>
                <h3 className={`font-bold text-sm mb-1 ${
                  achievement.earned ? 'text-white' : 'text-gray-600'
                }`}>
                  {achievement.title}
                </h3>
                <p className={`text-xs ${
                  achievement.earned ? 'text-white/80' : 'text-gray-400'
                }`}>
                  {achievement.description}
                </p>
                
                {achievement.earned && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="absolute top-2 right-2 w-6 h-6 bg-white/20 rounded-full flex items-center justify-center"
                  >
                    <span className="text-xs">✓</span>
                  </motion.div>
                )}
              </div>
              
              {!achievement.earned && (
                <div className="absolute inset-0 bg-gray-200/50 flex items-center justify-center">
                  <div className="w-8 h-8 text-gray-400">
                    🔒
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {earnedCount > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="mt-6 p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg border border-yellow-200"
          >
            <p className="text-center text-orange-700 font-medium">
              🎉 Congratulations! You've earned {earnedCount} achievement{earnedCount !== 1 ? 's' : ''}!
            </p>
          </motion.div>
        )}
      </CardContent>
    </Card>
  );
}