"use client";

import { motion } from "framer-motion";
import {
  BrainCircuit,
  Shield,
  Zap,
  Users,
  TrendingUp,
  Globe,
  Clock,
  BarChart,
} from "lucide-react";

const features = [
  {
    icon: BrainCircuit,
    title: "AI-Powered Matching",
    description:
      "Our advanced AI algorithm matches brands with the perfect manufacturers based on capabilities, capacity, and requirements.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Shield,
    title: "Verified Manufacturers",
    description:
      "All manufacturers undergo rigorous verification including certifications, capacity audits, and quality checks.",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Zap,
    title: "Real-time Collaboration",
    description:
      "Integrated messaging, file sharing, and project management tools for seamless communication.",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Users,
    title: "Network Effects",
    description:
      "Join thousands of brands and manufacturers creating value through our growing ecosystem.",
    color: "from-orange-500 to-red-500",
  },
  {
    icon: TrendingUp,
    title: "Analytics Dashboard",
    description:
      "Comprehensive insights into your manufacturing pipeline, costs, and performance metrics.",
    color: "from-indigo-500 to-blue-500",
  },
  {
    icon: Globe,
    title: "Global Reach",
    description:
      "Connect with manufacturers across 50+ countries while managing everything from one dashboard.",
    color: "from-teal-500 to-green-500",
  },
  {
    icon: Clock,
    title: "Time-to-Market",
    description:
      "Reduce sourcing time from weeks to days with our streamlined matching and negotiation process.",
    color: "from-pink-500 to-rose-500",
  },
  {
    icon: BarChart,
    title: "Cost Optimization",
    description:
      "Competitive bidding and transparent pricing help you get the best value for your projects.",
    color: "from-amber-500 to-yellow-500",
  },
];

export function FeaturesSection() {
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
              Everything You Need to{" "}
              <span className="bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Streamline Manufacturing
              </span>
            </h2>
            <p className="text-xl text-gray-600">
              Our platform combines cutting-edge technology with industry
              expertise to transform how brands and manufacturers connect and
              collaborate.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group bg-white rounded-2xl p-8 border border-gray-200 hover:border-transparent hover:shadow-2xl transition-all duration-300"
            >
              <div
                className={`inline-flex p-4 rounded-xl bg-linear-to-br ${feature.color} mb-6`}
              >
                <feature.icon className="w-6 h-6 text-white" />
              </div>

              <h3 className="text-xl font-semibold mb-4 group-hover:text-gray-900 transition-colors">
                {feature.title}
              </h3>

              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>

              <div className="mt-6 pt-6 border-t border-gray-100 group-hover:border-gray-200 transition-colors">
                <div className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 group-hover:text-blue-600 transition-colors">
                  Learn more
                  <svg
                    className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
