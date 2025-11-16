import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Target, Trophy, BarChart3 } from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { motion } from "framer-motion";

export default function QuickActions({ stats }) {
  const actions = [
    {
      title: "Add New Task",
      description: "Create your next achievement",
      icon: Plus,
      href: createPageUrl("CreateTask"),
      gradient: "from-blue-500 to-purple-600",
      hoverGradient: "from-blue-600 to-purple-700"
    },
    {
      title: "View Progress",
      description: "See how amazing you're doing",
      icon: BarChart3,
      href: createPageUrl("Progress"),
      gradient: "from-green-500 to-emerald-600",
      hoverGradient: "from-green-600 to-emerald-700"
    }
  ];

  return (
    <div className="space-y-6">
      <Card className="shadow-xl bg-white/80 backdrop-blur-sm border-0">
        <CardHeader>
          <CardTitle className="text-xl font-bold text-gray-800">Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {actions.map((action, index) => (
            <motion.div
              key={action.title}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link to={action.href}>
                <Button
                  className={`w-full h-auto p-4 bg-gradient-to-r ${action.gradient} hover:${action.hoverGradient} text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105`}
                  variant="default"
                >
                  <div className="flex items-center gap-3 w-full">
                    <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                      <action.icon className="w-5 h-5" />
                    </div>
                    <div className="text-left flex-1">
                      <p className="font-semibold">{action.title}</p>
                      <p className="text-sm opacity-90">{action.description}</p>
                    </div>
                  </div>
                </Button>
              </Link>
            </motion.div>
          ))}
        </CardContent>
      </Card>

      {/* Motivational Quote */}
      <Card className="shadow-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white border-0">
        <CardContent className="p-6 text-center">
          <Trophy className="w-12 h-12 mx-auto mb-4 text-yellow-300" />
          <p className="font-semibold text-lg mb-2">
            "Success is the sum of small efforts repeated day in and day out."
          </p>
          <p className="text-sm opacity-90">- Robert Collier</p>
        </CardContent>
      </Card>

      {/* Achievement Preview */}
      {stats.completedTasks > 0 && (
        <Card className="shadow-xl bg-gradient-to-br from-green-500 to-emerald-600 text-white border-0">
          <CardContent className="p-6 text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-white/20 rounded-full flex items-center justify-center">
              <span className="text-2xl">🏆</span>
            </div>
            <p className="font-semibold text-lg mb-1">Amazing Work!</p>
            <p className="text-sm opacity-90">
              You've completed {stats.completedTasks} task{stats.completedTasks !== 1 ? 's' : ''}!
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}