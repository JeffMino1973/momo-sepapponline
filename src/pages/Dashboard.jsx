import React, { useState, useEffect } from "react";
import { Task } from "@/api/entities";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Plus, Target, Clock, Trophy, Zap, CheckCircle, AlertTriangle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import StatsOverview from "../components/dashboard/StatsOverview";
import TaskList from "../components/dashboard/TaskList";
import MotivationCard from "../components/dashboard/MotivationCard";
import QuickActions from "../components/dashboard/QuickActions";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedFilter, setSelectedFilter] = useState("all");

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

  const handleTaskUpdate = async (taskId, updates) => {
    await Task.update(taskId, updates);
    loadTasks();
  };

  const getFilteredTasks = () => {
    switch (selectedFilter) {
      case "pending":
        return tasks.filter(t => t.status === "pending");
      case "in_progress":
        return tasks.filter(t => t.status === "in_progress");
      case "overdue":
        return tasks.filter(t => t.status === "overdue" || new Date(t.due_date) < new Date());
      case "completed":
        return tasks.filter(t => t.status === "completed");
      default:
        return tasks;
    }
  };

  const getTaskStats = () => {
    const total = tasks.length;
    const completed = tasks.filter(t => t.status === "completed").length;
    const pending = tasks.filter(t => t.status === "pending").length;
    const overdue = tasks.filter(t => 
      t.status !== "completed" && new Date(t.due_date) < new Date()
    ).length;
    
    return { total, completed, pending, overdue };
  };

  const stats = getTaskStats();
  const filteredTasks = getFilteredTasks();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4"
        >
          <div>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
              Your Mission Control
            </h1>
            <p className="text-lg text-gray-600 font-medium">Ready to conquer your goals? Let's make it happen! 🚀</p>
          </div>
          <Link to={createPageUrl("CreateTask")}>
            <Button size="lg" className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              <Plus className="w-5 h-5 mr-2" />
              Add New Task
            </Button>
          </Link>
        </motion.div>

        <div className="grid lg:grid-cols-4 gap-6 mb-8">
          {/* Stats Overview */}
          <div className="lg:col-span-2">
            <StatsOverview stats={stats} isLoading={isLoading} />
          </div>
          
          {/* Motivation Card */}
          <div className="lg:col-span-2">
            <MotivationCard tasks={tasks} />
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Task List */}
          <div className="lg:col-span-2">
            <TaskList
              tasks={filteredTasks}
              isLoading={isLoading}
              selectedFilter={selectedFilter}
              setSelectedFilter={setSelectedFilter}
              onTaskUpdate={handleTaskUpdate}
            />
          </div>

          {/* Quick Actions */}
          <div>
            <QuickActions stats={stats} />
          </div>
        </div>
      </div>
    </div>
  );
}