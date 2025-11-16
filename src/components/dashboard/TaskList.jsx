
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle, Clock, AlertTriangle, Calendar, Flag, Sparkles, Target } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { format } from "date-fns";
import { Skeleton } from "@/components/ui/skeleton";

export default function TaskList({ tasks, isLoading, selectedFilter, setSelectedFilter, onTaskUpdate }) {
  const priorityColors = {
    low: "bg-blue-100 text-blue-800 border-blue-200",
    medium: "bg-yellow-100 text-yellow-800 border-yellow-200",
    high: "bg-orange-100 text-orange-800 border-orange-200",
    critical: "bg-red-100 text-red-800 border-red-200"
  };

  const statusIcons = {
    pending: <Clock className="w-4 h-4 text-gray-400" />,
    in_progress: <Sparkles className="w-4 h-4 text-blue-500" />,
    completed: <CheckCircle className="w-4 h-4 text-green-500" />,
    overdue: <AlertTriangle className="w-4 h-4 text-red-500" />
  };

  const handleMarkComplete = async (task) => {
    await onTaskUpdate(task.id, {
      status: "completed",
      completed_at: new Date().toISOString()
    });
  };

  const handleMarkInProgress = async (task) => {
    await onTaskUpdate(task.id, { status: "in_progress" });
  };

  const getSoundIndicator = (task) => {
    if (task.notification_sound === 'custom' && task.custom_sound_url) {
      return (
        <Badge variant="outline" className="bg-indigo-50 text-indigo-700 border-indigo-200">
          🎵 Custom Sound
        </Badge>
      );
    } else if (task.notification_sound && task.notification_sound !== 'default') {
      const soundLabels = {
        bell: "🔔 Bell",
        chime: "🎐 Chime",
        ding: "🛎️ Ding",
        notification: "📱 Notification",
        success: "✨ Success",
        alert: "⚠️ Alert"
      };
      return (
        <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
          {soundLabels[task.notification_sound] || `🔊 ${task.notification_sound}`}
        </Badge>
      );
    }
    return null;
  };

  if (isLoading) {
    return (
      <Card className="shadow-xl bg-white/80 backdrop-blur-sm border-0">
        <CardHeader>
          <Skeleton className="h-6 w-32" />
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {Array(3).fill(0).map((_, i) => (
              <div key={i} className="p-4 border rounded-lg">
                <div className="flex justify-between items-start mb-2">
                  <Skeleton className="h-6 w-48" />
                  <Skeleton className="h-6 w-16" />
                </div>
                <Skeleton className="h-4 w-full mb-2" />
                <div className="flex gap-2">
                  <Skeleton className="h-6 w-20" />
                  <Skeleton className="h-6 w-24" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="shadow-xl bg-white/80 backdrop-blur-sm border-0">
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle className="text-xl font-bold text-gray-800">Your Tasks</CardTitle>
          <Tabs value={selectedFilter} onValueChange={setSelectedFilter}>
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="pending">Pending</TabsTrigger>
              <TabsTrigger value="in_progress">Active</TabsTrigger>
              <TabsTrigger value="overdue">Overdue</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <AnimatePresence mode="wait">
            {tasks.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-12"
              >
                <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full flex items-center justify-center">
                  <Target className="w-10 h-10 text-blue-500" />
                </div>
                <p className="text-lg font-semibold text-gray-600">No tasks yet!</p>
                <p className="text-gray-500 mt-1">Ready to start achieving your goals?</p>
              </motion.div>
            ) : (
              tasks.map((task, index) => (
                <motion.div
                  key={task.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: index * 0.05 }}
                  className={`bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-4 border-l-4 transition-all duration-300 hover:shadow-lg ${
                    task.status === 'completed' ? 'border-l-green-500 opacity-75' :
                    task.status === 'overdue' ? 'border-l-red-500' :
                    task.priority === 'critical' ? 'border-l-red-400' :
                    task.priority === 'high' ? 'border-l-orange-400' :
                    'border-l-blue-400'
                  }`}
                >
                  <div className="flex justify-between items-start mb-3">
                    <h3 className={`font-semibold text-lg ${
                      task.status === 'completed' ? 'line-through text-gray-500' : 'text-gray-800'
                    }`}>
                      {task.title}
                    </h3>
                    <div className="flex items-center gap-2">
                      {statusIcons[task.status]}
                    </div>
                  </div>

                  {task.description && (
                    <p className="text-gray-600 mb-3 text-sm leading-relaxed">
                      {task.description}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <Badge className={priorityColors[task.priority]}>
                      <Flag className="w-3 h-3 mr-1" />
                      {task.priority}
                    </Badge>

                    <Badge variant="outline" className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {format(new Date(task.due_date), 'MMM d, h:mm a')}
                    </Badge>

                    {task.reminder_type === 'motivational' && (
                      <Badge className="bg-purple-100 text-purple-800 border-purple-200">
                        <Sparkles className="w-3 h-3 mr-1" />
                        Motivational
                      </Badge>
                    )}

                    {getSoundIndicator(task)}
                  </div>

                  {task.motivation_message && (
                    <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-3 mb-3 border border-purple-100">
                      <p className="text-sm text-purple-700 font-medium">💪 {task.motivation_message}</p>
                    </div>
                  )}

                  {task.completion_reward && task.status !== 'completed' && (
                    <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg p-3 mb-3 border border-yellow-100">
                      <p className="text-sm text-orange-700">🎁 Reward: {task.completion_reward}</p>
                    </div>
                  )}

                  {task.status !== 'completed' && (
                    <div className="flex gap-2 mt-4">
                      {task.status === 'pending' && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleMarkInProgress(task)}
                          className="bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100"
                        >
                          Start Task
                        </Button>
                      )}
                      <Button
                        size="sm"
                        onClick={() => handleMarkComplete(task)}
                        className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white"
                      >
                        <CheckCircle className="w-4 h-4 mr-1" />
                        Mark Complete
                      </Button>
                    </div>
                  )}

                  {task.status === 'completed' && task.completion_reward && (
                    <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-3 border border-green-200">
                      <p className="text-sm text-green-700 font-medium">🎉 Time for your reward: {task.completion_reward}</p>
                    </div>
                  )}
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </CardContent>
    </Card>
  );
}
