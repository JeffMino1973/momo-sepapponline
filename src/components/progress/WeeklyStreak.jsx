import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { format, subDays, startOfDay } from 'date-fns';
import { motion } from "framer-motion";

export default function WeeklyStreak({ tasks }) {
  const today = new Date();
  const last7Days = Array.from({length: 7}, (_, i) => {
    const date = subDays(today, 6 - i);
    return {
      date: date,
      dayName: format(date, 'EEE'),
      dayNum: format(date, 'd'),
      isToday: startOfDay(date).getTime() === startOfDay(today).getTime(),
      hasTask: false
    };
  });

  // Mark days with completed tasks
  const completedTasks = tasks.filter(t => t.status === 'completed');
  completedTasks.forEach(task => {
    const completedDate = startOfDay(new Date(task.completed_at || task.updated_date));
    const dayData = last7Days.find(day => 
      startOfDay(day.date).getTime() === completedDate.getTime()
    );
    if (dayData) {
      dayData.hasTask = true;
    }
  });

  return (
    <Card className="shadow-xl bg-white/80 backdrop-blur-sm border-0">
      <CardHeader>
        <CardTitle className="text-xl font-bold text-gray-800">7-Day Streak</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-7 gap-2">
          {last7Days.map((day, index) => (
            <motion.div
              key={day.date.toISOString()}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <p className="text-xs font-medium text-gray-600 mb-2">
                {day.dayName}
              </p>
              <div
                className={`w-12 h-12 mx-auto rounded-full border-2 flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                  day.hasTask
                    ? 'bg-gradient-to-r from-green-400 to-emerald-500 text-white border-green-400 shadow-lg'
                    : day.isToday
                    ? 'bg-blue-100 text-blue-600 border-blue-300'
                    : 'bg-gray-100 text-gray-400 border-gray-200'
                }`}
              >
                {day.hasTask ? '✓' : day.dayNum}
              </div>
              {day.hasTask && (
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="text-xs text-green-600 font-medium mt-1"
                >
                  Done!
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
        
        <div className="mt-6 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-100">
          <p className="text-center text-purple-700 font-medium">
            🔥 Keep the momentum going! Every day counts!
          </p>
        </div>
      </CardContent>
    </Card>
  );
}