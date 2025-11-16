import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { format, subDays, startOfDay } from 'date-fns';

export default function ProgressChart({ tasks }) {
  const last7Days = Array.from({length: 7}, (_, i) => {
    const date = subDays(new Date(), 6 - i);
    return {
      date: date,
      dayName: format(date, 'EEE'),
      fullDate: format(date, 'MMM d'),
      completed: 0
    };
  });

  // Count completed tasks per day
  tasks.filter(t => t.status === 'completed').forEach(task => {
    const completedDate = startOfDay(new Date(task.completed_at || task.updated_date));
    const dayData = last7Days.find(day => 
      startOfDay(day.date).getTime() === completedDate.getTime()
    );
    if (dayData) {
      dayData.completed++;
    }
  });

  const maxCompleted = Math.max(...last7Days.map(d => d.completed), 5);

  return (
    <Card className="shadow-xl bg-white/80 backdrop-blur-sm border-0">
      <CardHeader>
        <CardTitle className="text-xl font-bold text-gray-800">Weekly Progress</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={last7Days} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey="dayName" 
              axisLine={false}
              tickLine={false}
              fontSize={12}
              fill="#6B7280"
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              fontSize={12}
              fill="#6B7280"
              domain={[0, maxCompleted]}
            />
            <Tooltip 
              content={({ active, payload, label }) => {
                if (active && payload && payload.length) {
                  const data = payload[0].payload;
                  return (
                    <div className="bg-white shadow-lg rounded-lg p-3 border">
                      <p className="font-semibold text-gray-800">{data.fullDate}</p>
                      <p className="text-blue-600">
                        {payload[0].value} task{payload[0].value !== 1 ? 's' : ''} completed
                      </p>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Bar 
              dataKey="completed" 
              fill="url(#gradient)"
              radius={[4, 4, 0, 0]}
            />
            <defs>
              <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3B82F6" />
                <stop offset="100%" stopColor="#8B5CF6" />
              </linearGradient>
            </defs>
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}