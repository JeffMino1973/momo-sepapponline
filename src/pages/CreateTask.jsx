
import React, { useState } from "react";
import { Task } from "@/api/entities";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Sparkles, Target, Clock, Trophy } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { motion } from "framer-motion";
import SoundSelector from "../components/task/SoundSelector"; // Added import

export default function CreateTask() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [task, setTask] = useState({
    title: "",
    description: "",
    due_date: "",
    priority: "medium",
    reminder_type: "standard",
    notification_sound: "default", // Added new field
    custom_sound_url: "", // Added new field
    completion_reward: "",
    motivation_message: "",
    status: "pending"
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!task.title || !task.due_date) return;

    setIsSubmitting(true);
    try {
      await Task.create({
        ...task,
        due_date: new Date(task.due_date).toISOString()
      });
      navigate(createPageUrl("Dashboard"));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field, value) => {
    setTask(prev => ({ ...prev, [field]: value }));
  };

  const priorityColors = {
    low: "from-blue-400 to-blue-600",
    medium: "from-yellow-400 to-orange-600",
    high: "from-orange-400 to-red-600",
    critical: "from-red-500 to-pink-600"
  };

  const reminderTypes = {
    gentle: { label: "Gentle Nudges", desc: "Soft reminders to keep you on track", emoji: "🌸" },
    standard: { label: "Standard Alerts", desc: "Regular notifications", emoji: "⏰" },
    urgent: { label: "Power Reminders", desc: "Strong notifications for important tasks", emoji: "⚡" },
    motivational: { label: "Motivation Boost", desc: "Inspiring messages with reminders", emoji: "🚀" }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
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
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Create Your Next Achievement
            </h1>
            <p className="text-gray-600 mt-1">Turn your goals into reality with smart reminders and motivation</p>
          </div>
        </motion.div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Main Task Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="shadow-xl bg-white/80 backdrop-blur-sm border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl">
                  <Target className="w-6 h-6 text-blue-500" />
                  Task Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label htmlFor="title" className="text-base font-semibold">What do you want to accomplish?</Label>
                  <Input
                    id="title"
                    placeholder="e.g., Complete project presentation, Exercise for 30 minutes..."
                    value={task.title}
                    onChange={(e) => handleInputChange('title', e.target.value)}
                    className="mt-2 text-lg p-6 border-2 focus:border-blue-400 transition-colors"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="description" className="text-base font-semibold">Add more details (optional)</Label>
                  <Textarea
                    id="description"
                    placeholder="Break down what needs to be done, add context, or any helpful notes..."
                    value={task.description}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                    className="mt-2 min-h-[120px] border-2 focus:border-blue-400 transition-colors"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="due_date" className="text-base font-semibold flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      When is this due?
                    </Label>
                    <Input
                      id="due_date"
                      type="datetime-local"
                      value={task.due_date}
                      onChange={(e) => handleInputChange('due_date', e.target.value)}
                      className="mt-2 border-2 focus:border-blue-400 transition-colors"
                      required
                    />
                  </div>

                  <div>
                    <Label className="text-base font-semibold">Priority Level</Label>
                    <Select value={task.priority} onValueChange={(value) => handleInputChange('priority', value)}>
                      <SelectTrigger className="mt-2 border-2 focus:border-blue-400 transition-colors">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {Object.entries(priorityColors).map(([priority, gradient]) => (
                          <SelectItem key={priority} value={priority}>
                            <div className="flex items-center gap-2">
                              <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${gradient}`}></div>
                              <span className="capitalize">{priority}</span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Motivation & Reminders */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="shadow-xl bg-gradient-to-br from-purple-50 to-pink-50 border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl">
                  <Sparkles className="w-6 h-6 text-purple-500" />
                  Motivation & Reminders
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label className="text-base font-semibold">Reminder Style</Label>
                  <Select value={task.reminder_type} onValueChange={(value) => handleInputChange('reminder_type', value)}>
                    <SelectTrigger className="mt-2 border-2 focus:border-purple-400 transition-colors">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(reminderTypes).map(([type, config]) => (
                        <SelectItem key={type} value={type}>
                          <div className="flex items-center gap-3">
                            <span className="text-lg">{config.emoji}</span>
                            <div>
                              <div className="font-medium">{config.label}</div>
                              <div className="text-sm text-gray-500">{config.desc}</div>
                            </div>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="motivation_message" className="text-base font-semibold">Personal motivation message</Label>
                  <Textarea
                    id="motivation_message"
                    placeholder="e.g., 'You've got this! Every step counts towards your goal!' or 'Remember why you started - you're stronger than you think!'"
                    value={task.motivation_message}
                    onChange={(e) => handleInputChange('motivation_message', e.target.value)}
                    className="mt-2 border-2 focus:border-purple-400 transition-colors"
                  />
                </div>

                <div>
                  <Label htmlFor="completion_reward" className="text-base font-semibold flex items-center gap-2">
                    <Trophy className="w-4 h-4" />
                    Reward yourself when you complete this
                  </Label>
                  <Input
                    id="completion_reward"
                    placeholder="e.g., Watch a movie, Buy a coffee, Take a relaxing bath..."
                    value={task.completion_reward}
                    onChange={(e) => handleInputChange('completion_reward', e.target.value)}
                    className="mt-2 border-2 focus:border-purple-400 transition-colors"
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Notification Sound Settings */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }} // Adjusted delay
          >
            <SoundSelector
              selectedSound={task.notification_sound}
              customSoundUrl={task.custom_sound_url}
              onSoundChange={(sound) => handleInputChange('notification_sound', sound)}
              onCustomSoundChange={(url) => handleInputChange('custom_sound_url', url)}
            />
          </motion.div>

          {/* Submit Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }} // Adjusted delay
            className="flex justify-end gap-4 pt-4"
          >
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate(createPageUrl("Dashboard"))}
              className="px-8"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting || !task.title || !task.due_date}
              size="lg"
              className="px-8 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 disabled:transform-none"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-white/30 border-t-white mr-2"></div>
                  Creating...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5 mr-2" />
                  Create Task
                </>
              )}
            </Button>
          </motion.div>
        </form>
      </div>
    </div>
  );
}
