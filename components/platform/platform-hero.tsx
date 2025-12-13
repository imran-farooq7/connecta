"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Sparkles, Shield, Zap, Target, Globe } from "lucide-react";

export function PlatformHero() {
  return (
    <section className="relative pt-32 pb-24 px-4 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-linear-to-br from-blue-50 via-white to-purple-50" />
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
      <div className="absolute bottom-1/3 right-10 w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />

      <div className="container mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-linear-to-r from-blue-100 to-purple-100 rounded-full">
              <Sparkles className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-medium text-blue-700">
                AI-Powered Manufacturing Platform
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
              The Future of{" "}
              <span className="bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Manufacturing
              </span>{" "}
              is Here
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed">
              Connect, collaborate, and scale with the world's most intelligent
              B2B manufacturing platform. AI-powered matching, real-time
              collaboration, and end-to-end project management.
            </p>

            {/* Key Features */}
            <div className="grid grid-cols-2 gap-4">
              {[
                {
                  icon: Target,
                  text: "AI-Powered Matching",
                  color: "text-blue-600",
                },
                {
                  icon: Shield,
                  text: "Verified Network",
                  color: "text-green-600",
                },
                {
                  icon: Zap,
                  text: "Real-time Tools",
                  color: "text-purple-600",
                },
                { icon: Globe, text: "Global Reach", color: "text-orange-600" },
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3 p-4 bg-white/50 backdrop-blur-sm rounded-xl border border-gray-100 hover:border-blue-200 hover:shadow-sm transition-all"
                >
                  <div className={`p-2 bg-blue-50 rounded-lg ${feature.color}`}>
                    <feature.icon className="w-5 h-5" />
                  </div>
                  <span className="font-medium text-gray-900">
                    {feature.text}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link
                href="/auth/register"
                className="group px-8 py-4 bg-linear-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold text-lg hover:shadow-2xl hover:scale-105 transition-all flex items-center justify-center gap-3"
              >
                Start Free Trial
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="#demo"
                className="px-8 py-4 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold text-lg hover:border-blue-600 hover:text-blue-600 transition-colors text-center"
              >
                Watch Demo
              </Link>
            </div>
          </motion.div>

          {/* Right Content - Platform Illustration */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* Main Platform Card */}
            <div className="bg-linear-to-br from-gray-900 to-gray-800 rounded-3xl p-1 shadow-2xl">
              <div className="bg-gray-900 rounded-2xl overflow-hidden">
                {/* Platform Header */}
                <div className="p-4 bg-gray-800 border-b border-gray-700 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex gap-1.5">
                      <div className="w-2.5 h-2.5 bg-red-500 rounded-full" />
                      <div className="w-2.5 h-2.5 bg-yellow-500 rounded-full" />
                      <div className="w-2.5 h-2.5 bg-green-500 rounded-full" />
                    </div>
                    <div className="text-sm text-gray-400 font-medium">
                      ManufacturerConnect Dashboard
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-xs text-gray-400">Live</span>
                  </div>
                </div>

                {/* Platform Content */}
                <div className="p-6">
                  {/* Stats Row */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-linear-to-r from-blue-900/50 to-blue-800/30 rounded-xl p-4">
                      <div className="text-sm text-blue-300 mb-1">
                        Active Briefs
                      </div>
                      <div className="text-2xl font-bold text-white">247</div>
                      <div className="text-xs text-blue-400">
                        +12% this month
                      </div>
                    </div>
                    <div className="bg-linear-to-r from-purple-900/50 to-purple-800/30 rounded-xl p-4">
                      <div className="text-sm text-purple-300 mb-1">
                        Match Rate
                      </div>
                      <div className="text-2xl font-bold text-white">96%</div>
                      <div className="text-xs text-purple-400">
                        Industry leading
                      </div>
                    </div>
                  </div>

                  {/* Recent Activity */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                          <span className="text-white text-sm font-bold">
                            NT
                          </span>
                        </div>
                        <div>
                          <div className="text-sm text-white">
                            NovaTech Packaging
                          </div>
                          <div className="text-xs text-gray-400">
                            AI match found
                          </div>
                        </div>
                      </div>
                      <div className="text-xs text-green-400">Just now</div>
                    </div>

                    <div className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                          <span className="text-white text-sm font-bold">
                            EG
                          </span>
                        </div>
                        <div>
                          <div className="text-sm text-white">EcoGoods</div>
                          <div className="text-xs text-gray-400">
                            Proposal accepted
                          </div>
                        </div>
                      </div>
                      <div className="text-xs text-gray-400">2 hours ago</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="absolute -top-6 -left-6 bg-white p-4 rounded-xl shadow-2xl border border-gray-200"
            >
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                <div className="text-sm font-semibold text-gray-900">
                  Live Chat
                </div>
              </div>
              <div className="text-xs text-gray-600 mt-1">
                3 manufacturers online
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 15, 0] }}
              transition={{ repeat: Infinity, duration: 4, delay: 1 }}
              className="absolute -bottom-6 -right-6 bg-linear-to-r from-blue-600 to-purple-600 p-4 rounded-xl shadow-2xl text-white"
            >
              <div className="text-sm font-semibold">AI Assistant</div>
              <div className="text-xs opacity-90 mt-1">Analyzing brief...</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
