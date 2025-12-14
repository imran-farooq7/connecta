"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BarChart3,
  MessageSquare,
  FileText,
  Users,
  Settings,
  Bell,
  Search,
  Filter,
  ChevronRight,
  Sparkles,
  Target,
  Clock,
} from "lucide-react";

const dashboardTabs = [
  { id: "overview", label: "Overview", icon: BarChart3 },
  { id: "briefs", label: "Briefs", icon: FileText },
  { id: "manufacturers", label: "Manufacturers", icon: Users },
  { id: "ai", label: "AI Assistant", icon: Sparkles },
];

const mockBriefs = [
  {
    id: 1,
    title: "Eco-Friendly Packaging",
    status: "Active",
    matches: 12,
    progress: 85,
  },
  {
    id: 2,
    title: "Custom Apparel Manufacturing",
    status: "Reviewing",
    matches: 8,
    progress: 60,
  },
  {
    id: 3,
    title: "Electronics Assembly",
    status: "Draft",
    matches: 0,
    progress: 30,
  },
  {
    id: 4,
    title: "Sustainable Materials Sourcing",
    status: "Active",
    matches: 15,
    progress: 90,
  },
];

const mockManufacturers = [
  {
    id: 1,
    name: "Precision Manufacturing Co.",
    match: 96,
    location: "Vietnam",
    capabilities: 8,
  },
  {
    id: 2,
    name: "EcoFab Solutions",
    match: 92,
    location: "Germany",
    capabilities: 6,
  },
  {
    id: 3,
    name: "Rapid Prototype Labs",
    match: 88,
    location: "USA",
    capabilities: 7,
  },
  {
    id: 4,
    name: "Quality Assembly Inc.",
    match: 85,
    location: "Mexico",
    capabilities: 5,
  },
];

export function DashboardPreview() {
  const [activeTab, setActiveTab] = useState("overview");
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <section className="py-24 px-4 bg-linear-to-b from-white to-gray-50">
      <div className="container mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6">
              Power Your Manufacturing{" "}
              <span className="bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Workflow
              </span>
            </h2>
            <p className="text-xl text-gray-600">
              Everything you need to manage your manufacturing pipeline in one
              intelligent dashboard
            </p>
          </motion.div>
        </div>

        {/* Interactive Dashboard */}
        <div className="max-w-6xl mx-auto">
          {/* Dashboard Header */}
          <div className="bg-white rounded-2xl shadow-xl mb-8 overflow-hidden">
            {/* Top Navigation */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div className="flex items-center gap-4">
                {dashboardTabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                      activeTab === tab.id
                        ? "bg-blue-50 text-blue-600"
                        : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                    }`}
                  >
                    <tab.icon className="w-4 h-4" />
                    <span className="font-medium">{tab.label}</span>
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search manufacturers, briefs..."
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <button className="p-2 text-gray-600 hover:text-gray-900">
                  <Bell className="w-5 h-5" />
                </button>
                <button className="p-2 text-gray-600 hover:text-gray-900">
                  <Settings className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Dashboard Content */}
            <div className="p-8">
              <AnimatePresence mode="wait">
                {activeTab === "overview" && (
                  <motion.div
                    key="overview"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="grid lg:grid-cols-3 gap-8"
                  >
                    {/* Stats Cards */}
                    <div className="lg:col-span-2">
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                        {[
                          {
                            label: "Active Briefs",
                            value: "12",
                            change: "+2",
                            color: "blue",
                          },
                          {
                            label: "Proposals",
                            value: "47",
                            change: "+8",
                            color: "green",
                          },
                          {
                            label: "Matches",
                            value: "96%",
                            change: "+4%",
                            color: "purple",
                          },
                          {
                            label: "Savings",
                            value: "$124K",
                            change: "+18%",
                            color: "orange",
                          },
                        ].map((stat, index) => (
                          <div
                            key={index}
                            className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-lg transition-shadow"
                          >
                            <div className="text-sm text-gray-600 mb-1">
                              {stat.label}
                            </div>
                            <div className="text-2xl font-bold text-gray-900 mb-1">
                              {stat.value}
                            </div>
                            <div
                              className={`text-sm font-medium text-${stat.color}-600`}
                            >
                              {stat.change} this month
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Briefs List */}
                      <div className="bg-white border border-gray-200 rounded-xl p-6">
                        <div className="flex items-center justify-between mb-6">
                          <h3 className="text-lg font-semibold">
                            Recent Briefs
                          </h3>
                          <button className="text-blue-600 text-sm font-medium flex items-center gap-1">
                            View all <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="space-y-4">
                          {mockBriefs.map((brief) => (
                            <div
                              key={brief.id}
                              onMouseEnter={() => setHoveredCard(brief.id)}
                              onMouseLeave={() => setHoveredCard(null)}
                              className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-sm transition-all group"
                            >
                              <div className="flex items-center gap-4">
                                <div
                                  className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                                    brief.status === "Active"
                                      ? "bg-blue-50"
                                      : brief.status === "Reviewing"
                                      ? "bg-yellow-50"
                                      : "bg-gray-50"
                                  }`}
                                >
                                  <FileText
                                    className={`w-6 h-6 ${
                                      brief.status === "Active"
                                        ? "text-blue-600"
                                        : brief.status === "Reviewing"
                                        ? "text-yellow-600"
                                        : "text-gray-600"
                                    }`}
                                  />
                                </div>
                                <div>
                                  <div className="font-medium text-gray-900">
                                    {brief.title}
                                  </div>
                                  <div className="flex items-center gap-4 mt-1">
                                    <span className="text-sm text-gray-600">
                                      {brief.matches} matches
                                    </span>
                                    <span
                                      className={`text-xs px-2 py-1 rounded-full ${
                                        brief.status === "Active"
                                          ? "bg-blue-100 text-blue-700"
                                          : brief.status === "Reviewing"
                                          ? "bg-yellow-100 text-yellow-700"
                                          : "bg-gray-100 text-gray-700"
                                      }`}
                                    >
                                      {brief.status}
                                    </span>
                                  </div>
                                </div>
                              </div>

                              <div className="flex items-center gap-6">
                                <div className="w-32 hidden md:block">
                                  <div className="flex items-center justify-between mb-1">
                                    <span className="text-sm text-gray-600">
                                      Progress
                                    </span>
                                    <span className="text-sm font-medium">
                                      {brief.progress}%
                                    </span>
                                  </div>
                                  <div className="w-full bg-gray-200 rounded-full h-2">
                                    <div
                                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                                      style={{ width: `${brief.progress}%` }}
                                    />
                                  </div>
                                </div>

                                <motion.button
                                  animate={
                                    hoveredCard === brief.id
                                      ? { x: 5 }
                                      : { x: 0 }
                                  }
                                  className="p-2 text-gray-400 hover:text-blue-600"
                                >
                                  <ChevronRight className="w-5 h-5" />
                                </motion.button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* AI Assistant & Quick Actions */}
                    <div className="space-y-8">
                      {/* AI Assistant */}
                      <div className="bg-linear-to-br from-blue-50 to-purple-50 border border-blue-100 rounded-xl p-6">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="p-2 bg-linear-to-r from-blue-600 to-purple-600 rounded-lg">
                            <Sparkles className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900">
                              AI Assistant
                            </h3>
                            <p className="text-sm text-gray-600">
                              Ready to help
                            </p>
                          </div>
                        </div>
                        <p className="text-gray-700 mb-4">
                          Need help with your brief? I can analyze requirements
                          and suggest improvements.
                        </p>
                        <button className="w-full bg-linear-to-r from-blue-600 to-purple-600 text-white py-2 rounded-lg font-medium hover:opacity-90 transition-opacity">
                          Ask AI Assistant
                        </button>
                      </div>

                      {/* Quick Actions */}
                      <div className="bg-white border border-gray-200 rounded-xl p-6">
                        <h3 className="font-semibold text-gray-900 mb-4">
                          Quick Actions
                        </h3>
                        <div className="space-y-3">
                          {[
                            {
                              icon: FileText,
                              label: "Create New Brief",
                              color: "blue",
                            },
                            {
                              icon: Users,
                              label: "Find Manufacturers",
                              color: "green",
                            },
                            {
                              icon: MessageSquare,
                              label: "Check Messages",
                              color: "purple",
                            },
                            {
                              icon: BarChart3,
                              label: "View Analytics",
                              color: "orange",
                            },
                          ].map((action, index) => (
                            <button
                              key={index}
                              className="w-full flex items-center gap-3 p-3 text-left text-gray-700 hover:bg-gray-50 rounded-lg transition-colors group"
                            >
                              <div
                                className={`p-2 bg-${action.color}-50 rounded-lg`}
                              >
                                <action.icon
                                  className={`w-4 h-4 text-${action.color}-600`}
                                />
                              </div>
                              <span className="font-medium flex-1">
                                {action.label}
                              </span>
                              <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-gray-600" />
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
                {activeTab === "briefs" && (
                  <motion.div
                    key="overview"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                  >
                    {/* Stats Cards */}
                    <div className="bg-white border border-gray-200 rounded-xl p-6">
                      <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-semibold">Recent Briefs</h3>
                        <button className="text-blue-600 text-sm font-medium flex items-center gap-1">
                          View all <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="space-y-4">
                        {mockBriefs.map((brief) => (
                          <div
                            key={brief.id}
                            onMouseEnter={() => setHoveredCard(brief.id)}
                            onMouseLeave={() => setHoveredCard(null)}
                            className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-sm transition-all group"
                          >
                            <div className="flex items-center gap-4">
                              <div
                                className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                                  brief.status === "Active"
                                    ? "bg-blue-50"
                                    : brief.status === "Reviewing"
                                    ? "bg-yellow-50"
                                    : "bg-gray-50"
                                }`}
                              >
                                <FileText
                                  className={`w-6 h-6 ${
                                    brief.status === "Active"
                                      ? "text-blue-600"
                                      : brief.status === "Reviewing"
                                      ? "text-yellow-600"
                                      : "text-gray-600"
                                  }`}
                                />
                              </div>
                              <div>
                                <div className="font-medium text-gray-900">
                                  {brief.title}
                                </div>
                                <div className="flex items-center gap-4 mt-1">
                                  <span className="text-sm text-gray-600">
                                    {brief.matches} matches
                                  </span>
                                  <span
                                    className={`text-xs px-2 py-1 rounded-full ${
                                      brief.status === "Active"
                                        ? "bg-blue-100 text-blue-700"
                                        : brief.status === "Reviewing"
                                        ? "bg-yellow-100 text-yellow-700"
                                        : "bg-gray-100 text-gray-700"
                                    }`}
                                  >
                                    {brief.status}
                                  </span>
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center gap-6">
                              <div className="w-32 hidden md:block">
                                <div className="flex items-center justify-between mb-1">
                                  <span className="text-sm text-gray-600">
                                    Progress
                                  </span>
                                  <span className="text-sm font-medium">
                                    {brief.progress}%
                                  </span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                  <div
                                    className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                                    style={{ width: `${brief.progress}%` }}
                                  />
                                </div>
                              </div>

                              <motion.button
                                animate={
                                  hoveredCard === brief.id ? { x: 5 } : { x: 0 }
                                }
                                className="p-2 text-gray-400 hover:text-blue-600"
                              >
                                <ChevronRight className="w-5 h-5" />
                              </motion.button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === "manufacturers" && (
                  <motion.div
                    key="manufacturers"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="space-y-6"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold">Top Matches</h3>
                      <div className="flex items-center gap-3">
                        <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm">
                          <Filter className="w-4 h-4" />
                          Filters
                        </button>
                        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium">
                          View All Manufacturers
                        </button>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      {mockManufacturers.map((manufacturer) => (
                        <div
                          key={manufacturer.id}
                          className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all hover:border-blue-300"
                        >
                          <div className="flex items-start justify-between mb-4">
                            <div>
                              <h4 className="font-semibold text-gray-900 mb-1">
                                {manufacturer.name}
                              </h4>
                              <div className="flex items-center gap-3 text-sm text-gray-600">
                                <span>{manufacturer.location}</span>
                                <span>•</span>
                                <span>
                                  {manufacturer.capabilities} capabilities
                                </span>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <Target className="w-4 h-4 text-green-500" />
                              <span className="font-bold text-green-600">
                                {manufacturer.match}%
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-4">
                            <button className="flex-1 py-2 border border-blue-600 text-blue-600 rounded-lg font-medium hover:bg-blue-50 transition-colors">
                              View Profile
                            </button>
                            <button className="flex-1 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors">
                              Contact
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
                {activeTab === "ai" && (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* AI Assistant */}
                    <div className="bg-linear-to-br from-blue-50 to-purple-50 border border-blue-100 rounded-xl p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-linear-to-r from-blue-600 to-purple-600 rounded-lg">
                          <Sparkles className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">
                            AI Assistant
                          </h3>
                          <p className="text-sm text-gray-600">Ready to help</p>
                        </div>
                      </div>
                      <p className="text-gray-700 mb-4">
                        Need help with your brief? I can analyze requirements
                        and suggest improvements.
                      </p>
                      <button className="w-full bg-linear-to-r from-blue-600 to-purple-600 text-white py-2 rounded-lg font-medium hover:opacity-90 transition-opacity">
                        Ask AI Assistant
                      </button>
                    </div>

                    {/* Quick Actions */}
                    <div className="bg-white border border-gray-200 rounded-xl p-6">
                      <h3 className="font-semibold text-gray-900 mb-4">
                        Quick Actions
                      </h3>
                      <div className="space-y-3">
                        {[
                          {
                            icon: FileText,
                            label: "Create New Brief",
                            color: "blue",
                          },
                          {
                            icon: Users,
                            label: "Find Manufacturers",
                            color: "green",
                          },
                          {
                            icon: MessageSquare,
                            label: "Check Messages",
                            color: "purple",
                          },
                          {
                            icon: BarChart3,
                            label: "View Analytics",
                            color: "orange",
                          },
                        ].map((action, index) => (
                          <button
                            key={index}
                            className="w-full flex items-center gap-3 p-3 text-left text-gray-700 hover:bg-gray-50 rounded-lg transition-colors group"
                          >
                            <div
                              className={`p-2 bg-${action.color}-50 rounded-lg`}
                            >
                              <action.icon
                                className={`w-4 h-4 text-${action.color}-600`}
                              />
                            </div>
                            <span className="font-medium flex-1">
                              {action.label}
                            </span>
                            <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-gray-600" />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
