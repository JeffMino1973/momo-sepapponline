import React, { useState, useEffect } from "react";
import { Task } from "@/api/entities";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Trophy, Target, Clock, TrendingUp, Calendar, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { motion } from "framer-motion";
import { format, subDays, startOfDay } from "date-fns";

import ProgressChart from "../components/progress/ProgressChart";
import AchievementBadges from "../components/progress/AchievementBadges";
import WeeklyStreak from "../components/progress/WeeklyStreak";

export default function Progress() {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    setIsLoading(true);
    try {
      const fetchedTasks = await Task.list("-created_date");
      setTasks(fetchedTasks);
    } finally {
      setIsLoading(false);
    }
  };

  const getProgressStats = () => {
    const today = startOfDay(new Date());
    const last7Days = Array.from({length: 7}, (_, i) => subDays(today, i));
    
    const completedTasks = tasks.filter(t => t.status === "completed");
    const totalTasks = tasks.length;
    const completionRate = totalTasks > 0 ? Math.round((completedTasks.length / totalTasks) * 100) : 0;
    
    // Tasks completed this week
    const thisWeekCompleted = completedTasks.filter(task => {
      const completedDate = startOfDay(new Date(task.completed_at || task.updated_date));
      return last7Days.some(day => day.getTime() === completedDate.getTime());
    }).length;

    // Current streak calculation
    let currentStreak = 0;
    const sortedCompletedTasks = completedTasks
      .sort((a, b) => new Date(b.completed_at || b.updated_date) - new Date(a.completed_at || a.updated_date));
    
    if (sortedCompletedTasks.length > 0) {
      currentStreak = 1;
      for (let i = 1; i < sortedCompletedTasks.length; i++) {
        const prevDate = startOfDay(new Date(sortedCompletedTasks[i-1].completed_at || sortedCompletedTasks[i-1].updated_date));
        const currentDate = startOfDay(new Date(sortedCompletedTasks[i].completed_at || sortedCompletedTasks[i].updated_date));
        const dayDiff = Math.abs((prevDate - currentDate) / (1000 * 60 * 60 * 24));
        
        if (dayDiff <= 1) {
          currentStreak++;
        } else {
          break;
        }
      }
    }

    return {
      totalTasks,
      completedTasks: completedTasks.length,
      completionRate,
      thisWeekCompleted,
      currentStreak
    };
  };

  const stats = getProgressStats();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-4 mb-8"
        >
          <Button
            variant="outline"
            size="icon"
            onClick={() => navigate(createPageUrl("Dashboard"))}
            className="rounded-full hover:shadow-lg transition-all duration-300"
          >
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
              Your Amazing Progress
            </h1>
            <p className="text-gray-600 mt-1">Look how far you've come! Every step counts 🎉</p>
          </div>
        </motion.div>

        {/* Key Stats */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-xl border-0">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-blue-100 text-sm font-medium">Completion Rate</p>
                    <p className="text-3xl font-bold mt-1">{stats.completionRate}%</p>
                  </div>
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                    <TrendingUp className="w-6 h-6" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="bg-gradient-to-br from-green-500 to-emerald-600 text-white shadow-xl border-0">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-green-100 text-sm font-medium">Tasks Done</p>
                    <p className="text-3xl font-bold mt-1">{stats.completedTasks}</p>
                  </div>
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                    <Trophy className="w-6 h-6" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="bg-gradient-to-br from-orange-500 to-red-600 text-white shadow-xl border-0">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-orange-100 text-sm font-medium">Current Streak</p>
                    <p className="text-3xl font-bold mt-1">{stats.currentStreak}</p>
                  </div>
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                    <Zap className="w-6 h-6" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="bg-gradient-to-br from-purple-500 to-pink-600 text-white shadow-xl border-0">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-purple-100 text-sm font-medium">This Week</p>
                    <p className="text-3xl font-bold mt-1">{stats.thisWeekCompleted}</p>
                  </div>
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                    <Calendar className="w-6 h-6" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Progress Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <ProgressChart tasks={tasks} />
          </motion.div>

          {/* Weekly Streak */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <WeeklyStreak tasks={tasks} />
          </motion.div>
        </div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mt-6"
        >
          <AchievementBadges stats={stats} />
        </motion.div>
      </div>
    </div>
  );
}