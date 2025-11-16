
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Target, Plus, BarChart3, Trophy, Zap } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  SidebarProvider,
  SidebarTrigger } from
"@/components/ui/sidebar";

const navigationItems = [
{
  title: "Dashboard",
  url: createPageUrl("Dashboard"),
  icon: Target,
  gradient: "from-blue-500 to-purple-600"
},
{
  title: "Add Task",
  url: createPageUrl("CreateTask"),
  icon: Plus,
  gradient: "from-green-500 to-emerald-600"
},
{
  title: "Progress",
  url: createPageUrl("Progress"),
  icon: BarChart3,
  gradient: "from-orange-500 to-red-600"
}];


export default function Layout({ children, currentPageName }) {
  const location = useLocation();

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <style>
          {`
            :root {
              --primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
              --success-gradient: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
              --warning-gradient: linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%);
              --background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
            }
            
            .animate-pulse-glow {
              animation: pulse-glow 2s ease-in-out infinite alternate;
            }
            
            @keyframes pulse-glow {
              from {
                box-shadow: 0 0 20px rgba(102, 126, 234, 0.3);
              }
              to {
                box-shadow: 0 0 30px rgba(102, 126, 234, 0.6);
              }
            }
          `}
        </style>
        
        <Sidebar className="border-r-0 shadow-xl bg-white/95 backdrop-blur-sm">
          <SidebarHeader className="border-b border-gray-100 p-6">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center animate-pulse-glow">
                  <Zap className="w-6 h-6 text-white" />
                </div>
              </div>
              <div>
                <h2 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">MOMO

                </h2>
                <p className="text-xs text-gray-500 font-medium">Stay Motivated, Get Things Done</p>
              </div>
            </div>
          </SidebarHeader>
          
          <SidebarContent className="p-4">
            <SidebarGroup>
              <SidebarGroupLabel className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-2 py-3">
                Navigation
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu className="space-y-2">
                  {navigationItems.map((item) =>
                  <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton
                      asChild
                      className={`group relative overflow-hidden rounded-xl p-3 transition-all duration-300 ${
                      location.pathname === item.url ?
                      'bg-gradient-to-r from-blue-50 to-purple-50 text-blue-700 shadow-lg' :
                      'hover:bg-gray-50 hover:shadow-md'}`
                      }>

                        <Link to={item.url} className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-lg bg-gradient-to-r ${item.gradient} flex items-center justify-center transition-transform group-hover:scale-110`}>
                            <item.icon className="w-4 h-4 text-white" />
                          </div>
                          <span className="font-semibold">{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  )}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            <SidebarGroup className="mt-8">
              <SidebarGroupLabel className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-2 py-3">
                Quick Stats
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Trophy className="w-4 h-4 text-amber-500" />
                      <span className="text-sm text-gray-600">Today's Streak</span>
                    </div>
                    <span className="font-bold text-amber-600">🔥 0</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Target className="w-4 h-4 text-blue-500" />
                      <span className="text-sm text-gray-600">Active Tasks</span>
                    </div>
                    <span className="font-bold text-blue-600">0</span>
                  </div>
                </div>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>

          <SidebarFooter className="border-t border-gray-100 p-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">🎯</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-800 text-sm">Ready to Achieve!</p>
                <p className="text-xs text-gray-500">You've got this! 💪</p>
              </div>
            </div>
          </SidebarFooter>
        </Sidebar>

        <main className="flex-1 flex flex-col min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
          <header className="bg-white/80 backdrop-blur-sm border-b border-gray-100 px-6 py-4 md:hidden sticky top-0 z-50">
            <div className="flex items-center gap-4">
              <SidebarTrigger className="hover:bg-gray-100 p-2 rounded-lg transition-colors duration-200" />
              <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">MOMO

              </h1>
            </div>
          </header>

          <div className="flex-1">
            {children}
          </div>
        </main>
      </div>
    </SidebarProvider>);

}
