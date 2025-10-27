import * as React from "react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Plus, BarChart3, Users, Eye, TrendingUp, FileText, Settings } from "lucide-react";

// Sample form analytics data
const formResponsesData = [
  { date: "Jan 1", responses: 45, views: 120 },
  { date: "Jan 2", responses: 52, views: 140 },
  { date: "Jan 3", responses: 38, views: 95 },
  { date: "Jan 4", responses: 67, views: 180 },
  { date: "Jan 5", responses: 71, views: 200 },
  { date: "Jan 6", responses: 89, views: 250 },
  { date: "Jan 7", responses: 94, views: 280 },
  { date: "Jan 8", responses: 103, views: 320 },
  { date: "Jan 9", responses: 87, views: 240 },
  { date: "Jan 10", responses: 76, views: 210 },
  { date: "Jan 11", responses: 112, views: 350 },
  { date: "Jan 12", responses: 98, views: 290 },
  { date: "Jan 13", responses: 125, views: 380 },
  { date: "Jan 14", responses: 134, views: 420 },
];

const chartConfig = {
  responses: {
    label: "Responses",
    color: "#3b82f6",
  },
  views: {
    label: "Views",
    color: "#10b981",
  },
};

// Sample form responses data
const formResponses = [
  {
    id: "RESP001",
    formName: "Contact Form - Homepage",
    submittedBy: "john.doe@email.com",
    submittedAt: "Jan 15, 2024",
    status: "New",
  },
  {
    id: "RESP002",
    formName: "Customer Feedback Survey",
    submittedBy: "jane.smith@email.com",
    submittedAt: "Jan 15, 2024",
    status: "Reviewed",
  },
  {
    id: "RESP003",
    formName: "Event Registration",
    submittedBy: "mike.johnson@email.com",
    submittedAt: "Jan 14, 2024",
    status: "Processed",
  },
  {
    id: "RESP004",
    formName: "Newsletter Signup",
    submittedBy: "sarah.wilson@email.com",
    submittedAt: "Jan 14, 2024",
    status: "New",
  },
  {
    id: "RESP005",
    formName: "Product Inquiry",
    submittedBy: "david.brown@email.com",
    submittedAt: "Jan 14, 2024",
    status: "Reviewed",
  },
];

export function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState({ name: "Developer", id: "dev-001" });
  const [activeChart, setActiveChart] = useState("responses");

  const handleStartBuilding = () => {
    navigate("/builder");
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Notion-style Sidebar */}
      <div className="fixed left-0 top-0 h-full w-60 bg-gray-50 border-r border-gray-200 z-40">
        <div className="p-3">
          {/* Logo */}
          <div className="flex items-center gap-2 mb-6 px-2 py-1">
            <div className="text-lg">📝</div>
            <span className="font-medium text-gray-900 text-sm">Artistic Forms</span>
          </div>

          {/* Navigation */}
          <nav className="space-y-0.5">
            <div className="flex items-center gap-2 px-2 py-1.5 text-gray-900 bg-gray-200 rounded text-sm">
              <BarChart3 className="w-4 h-4" />
              <span>Dashboard</span>
            </div>
            <button
              onClick={handleStartBuilding}
              className="flex items-center gap-2 px-2 py-1.5 text-gray-600 hover:text-gray-900 hover:bg-gray-200 rounded w-full text-left transition-colors text-sm"
            >
              <Plus className="w-4 h-4" />
              <span>Create Form</span>
            </button>
            <div className="flex items-center gap-2 px-2 py-1.5 text-gray-600 hover:text-gray-900 hover:bg-gray-200 rounded cursor-pointer transition-colors text-sm">
              <FileText className="w-4 h-4" />
              <span>My Forms</span>
            </div>
            <div className="flex items-center gap-2 px-2 py-1.5 text-gray-600 hover:text-gray-900 hover:bg-gray-200 rounded cursor-pointer transition-colors text-sm">
              <Users className="w-4 h-4" />
              <span>Responses</span>
            </div>
            <div className="flex items-center gap-2 px-2 py-1.5 text-gray-600 hover:text-gray-900 hover:bg-gray-200 rounded cursor-pointer transition-colors text-sm">
              <Settings className="w-4 h-4" />
              <span>Settings</span>
            </div>
          </nav>
        </div>

        {/* User Profile */}
        <div className="absolute bottom-3 left-3 right-3">
          <div className="flex items-center gap-2 p-2 hover:bg-gray-200 rounded cursor-pointer transition-colors">
            <div className="w-6 h-6 bg-blue-500 rounded flex items-center justify-center">
              <span className="text-white text-xs font-medium">
                {user.name.charAt(0)}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-gray-900 truncate">{user.name}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="ml-60">
        {/* Notion-style Header */}
        <header className="px-6 py-4 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-semibold text-gray-900">📊 Dashboard</h1>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleStartBuilding}
                className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded text-sm font-medium transition-colors flex items-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5" />
                New
              </button>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="p-6">
          {/* Stats Section - Notion style blocks */}
          <div className="mb-8">
            <h2 className="text-lg font-medium text-gray-900 mb-4">📈 Overview</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { title: "Total Forms", value: "24", icon: "📝", color: "bg-blue-50 border-blue-200" },
                { title: "Responses", value: "1,247", icon: "👥", color: "bg-green-50 border-green-200" },
                { title: "Views", value: "3,456", icon: "👁️", color: "bg-purple-50 border-purple-200" },
                { title: "Conversion", value: "36%", icon: "📊", color: "bg-orange-50 border-orange-200" },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className={`p-4 rounded-lg border ${stat.color}`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-lg">{stat.icon}</span>
                    <span className="text-sm font-medium text-gray-700">{stat.title}</span>
                  </div>
                  <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Charts Section - Notion style */}
          <div className="mb-8">
            <h2 className="text-lg font-medium text-gray-900 mb-4">📊 Analytics</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Form Responses Chart */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="bg-white border border-gray-200 rounded-lg p-4"
              >
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-medium text-gray-900">Form Responses</h3>
                    <p className="text-sm text-gray-500">Last 14 days</p>
                  </div>
                  <div className="text-2xl font-bold text-blue-600">
                    {formResponsesData.reduce((acc, curr) => acc + curr.responses, 0)}
                  </div>
                </div>
                <ChartContainer
                  config={chartConfig}
                  className="h-[200px] w-full"
                >
                  <BarChart
                    data={formResponsesData}
                    margin={{
                      left: 12,
                      right: 12,
                    }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                    <XAxis
                      dataKey="date"
                      tick={{ fontSize: 11, fill: '#6b7280' }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <ChartTooltip
                      content={
                        <ChartTooltipContent
                          className="bg-white border border-gray-200 shadow-lg rounded-lg"
                        />
                      }
                    />
                    <Bar
                      dataKey="responses"
                      fill={chartConfig.responses.color}
                      radius={[2, 2, 0, 0]}
                    />
                  </BarChart>
                </ChartContainer>
              </motion.div>

              {/* Form Views Chart */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="bg-white border border-gray-200 rounded-lg p-4"
              >
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-medium text-gray-900">Form Views</h3>
                    <p className="text-sm text-gray-500">Last 14 days</p>
                  </div>
                  <div className="text-2xl font-bold text-green-600">
                    {formResponsesData.reduce((acc, curr) => acc + curr.views, 0)}
                  </div>
                </div>
                <ChartContainer
                  config={chartConfig}
                  className="h-[200px] w-full"
                >
                  <BarChart
                    data={formResponsesData}
                    margin={{
                      left: 12,
                      right: 12,
                    }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                    <XAxis
                      dataKey="date"
                      tick={{ fontSize: 11, fill: '#6b7280' }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <ChartTooltip
                      content={
                        <ChartTooltipContent
                          className="bg-white border border-gray-200 shadow-lg rounded-lg"
                        />
                      }
                    />
                    <Bar
                      dataKey="views"
                      fill={chartConfig.views.color}
                      radius={[2, 2, 0, 0]}
                    />
                  </BarChart>
                </ChartContainer>
              </motion.div>
            </div>
          </div>

          {/* Recent Responses - Notion style table */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mb-8"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-medium text-gray-900">📋 Recent Responses</h2>
              <button className="text-sm text-gray-500 hover:text-gray-700">View all</button>
            </div>

            {/* Notion-style minimalist table */}
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-100 bg-gray-50">
                      <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Form
                      </th>
                      <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Submitted By
                      </th>
                      <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Date
                      </th>
                      <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {formResponses.map((response, index) => (
                      <tr key={response.id} className="hover:bg-gray-50 transition-colors">
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <span className="text-sm">📄</span>
                            <span className="text-sm font-medium text-gray-900">{response.formName}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-sm text-gray-600">{response.submittedBy}</span>
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-sm text-gray-500">{response.submittedAt}</span>
                        </td>
                        <td className="py-3 px-4">
                          <span
                            className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${response.status === 'New'
                                ? 'bg-blue-100 text-blue-800'
                                : response.status === 'Reviewed'
                                  ? 'bg-yellow-100 text-yellow-800'
                                  : 'bg-green-100 text-green-800'
                              }`}
                          >
                            {response.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>

          {/* Quick Actions - Notion style */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <h2 className="text-lg font-medium text-gray-900 mb-4">⚡ Quick Actions</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button
                onClick={handleStartBuilding}
                className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Plus className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">Create New Form</div>
                    <div className="text-sm text-gray-500">Start building a form</div>
                  </div>
                </div>
              </button>

              <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                    <BarChart3 className="w-4 h-4 text-green-600" />
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">View Analytics</div>
                    <div className="text-sm text-gray-500">Check form performance</div>
                  </div>
                </div>
              </button>

              <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Users className="w-4 h-4 text-purple-600" />
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">Manage Responses</div>
                    <div className="text-sm text-gray-500">Review submissions</div>
                  </div>
                </div>
              </button>
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  );
}