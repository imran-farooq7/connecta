"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle,
  Sparkles,
  Users,
  Zap,
  Shield,
  MessageSquare,
} from "lucide-react";
import { useState } from "react";

export function CTASection() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || isSubmitting) return;

    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setSubmitted(true);
      setIsSubmitting(false);
      setEmail("");

      // Reset after 5 seconds
      setTimeout(() => setSubmitted(false), 5000);
    }, 1500);
  };

  return (
    <section className="relative py-24 px-4 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-linear-to-br from-blue-50 via-white to-purple-50" />
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
      <div className="absolute bottom-1/4 right-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />

      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 25px 25px, rgba(0, 0, 0, 0.2) 2%, transparent 0%)`,
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      <div className="container mx-auto relative z-10">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-linear-to-r from-blue-100 to-purple-100 rounded-full mb-6">
              <Sparkles className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-medium text-blue-700">
                Join 5,000+ Businesses
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Transform Your{" "}
              <span className="bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Manufacturing Process
              </span>
              ?
            </h2>

            <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
              Join thousands of brands and manufacturers who have streamlined
              their sourcing, reduced costs, and accelerated production with our
              AI-powered platform.
            </p>
          </motion.div>

          {/* Stats Row */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
          >
            {[
              { value: "70%", label: "Faster Sourcing", icon: Zap },
              { value: "5,000+", label: "Active Users", icon: Users },
              { value: "96%", label: "Satisfaction Rate", icon: CheckCircle },
              { value: "$2.1B+", label: "Business Generated", icon: Shield },
            ].map((stat, index) => (
              <div
                key={index}
                className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all group"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-blue-50 rounded-lg group-hover:bg-blue-100 transition-colors">
                    <stat.icon className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900">
                    {stat.value}
                  </div>
                </div>
                <div className="text-sm text-gray-600 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Left Column - Primary CTA */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-linear-to-br from-blue-600 via-blue-700 to-purple-600 rounded-3xl p-8 text-white"
            >
              <div className="mb-8">
                <h3 className="text-2xl font-bold mb-4">
                  Start Your Free Trial
                </h3>
                <p className="text-blue-100">
                  Get full platform access for 14 days. No credit card required.
                </p>
              </div>

              <div className="space-y-4 mb-8">
                {[
                  "Unlimited brief creation",
                  "AI-powered manufacturer matching",
                  "Real-time chat with manufacturers",
                  "Secure file sharing",
                  "Basic analytics dashboard",
                ].map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-300 shrink-0" />
                    <span className="text-blue-100">{feature}</span>
                  </div>
                ))}
              </div>

              <Link
                href="/auth/register"
                className="group block w-full bg-white text-blue-600 py-4 rounded-xl font-semibold text-center hover:bg-blue-50 hover:shadow-xl transition-all mb-4"
              >
                <div className="flex items-center justify-center gap-2">
                  Get Started Free
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>

              <p className="text-center text-sm text-blue-200">
                No credit card required • Cancel anytime
              </p>
            </motion.div>

            {/* Right Column - Newsletter & Contact */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="space-y-8"
            >
              {/* Newsletter Form */}
              <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-lg">
                <div className="flex items-center gap-3 mb-6">
                  <MessageSquare className="w-6 h-6 text-blue-600" />
                  <h3 className="text-xl font-bold">
                    Get Manufacturing Insights
                  </h3>
                </div>

                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center p-6 bg-green-50 rounded-xl"
                  >
                    <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
                    <h4 className="font-bold text-gray-900 mb-2">Thank You!</h4>
                    <p className="text-gray-600">
                      You've been added to our newsletter. Check your inbox for
                      insights.
                    </p>
                  </motion.div>
                ) : (
                  <>
                    <p className="text-gray-600 mb-6">
                      Subscribe to our newsletter for industry trends, case
                      studies, and platform updates.
                    </p>
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="relative">
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="Enter your work email"
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          required
                        />
                      </div>
                      <button
                        type="submit"
                        disabled={isSubmitting || !email}
                        className="w-full bg-linear-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-semibold hover:opacity-90 disabled:opacity-50 transition-all"
                      >
                        {isSubmitting
                          ? "Subscribing..."
                          : "Subscribe to Newsletter"}
                      </button>
                    </form>
                  </>
                )}

                <p className="text-xs text-gray-500 mt-4 text-center">
                  We respect your privacy. Unsubscribe anytime.
                </p>
              </div>

              {/* Alternative CTAs */}
              <div className="space-y-4">
                <Link
                  href="/platform/demo"
                  className="group block p-6 bg-linear-to-r from-gray-50 to-white border border-gray-200 rounded-2xl hover:border-blue-300 hover:shadow-lg transition-all"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-gray-900 mb-1">
                        Schedule a Demo
                      </div>
                      <div className="text-sm text-gray-600">
                        Personalized walkthrough with our experts
                      </div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                  </div>
                </Link>

                <Link
                  href="/contact"
                  className="group block p-6 bg-linear-to-r from-gray-50 to-white border border-gray-200 rounded-2xl hover:border-purple-300 hover:shadow-lg transition-all"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-gray-900 mb-1">
                        Contact Sales
                      </div>
                      <div className="text-sm text-gray-600">
                        Enterprise solutions & custom pricing
                      </div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-purple-600 group-hover:translate-x-1 transition-all" />
                  </div>
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Social Proof */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="mt-16 pt-12 border-t border-gray-200"
          >
            <p className="text-center text-gray-600 mb-8">
              Trusted by innovative companies worldwide
            </p>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60">
              {[
                "NovaTech",
                "EcoGoods",
                "Precision Parts",
                "Global Retail",
                "Tech Startup",
                "Manufacturing Inc.",
              ].map((company, index) => (
                <div
                  key={index}
                  className="text-xl font-semibold text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {company}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Final Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="mt-16 text-center"
          >
            <div className="inline-flex flex-col sm:flex-row gap-6">
              <Link
                href="/auth/register"
                className="group px-8 py-4 bg-linear-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold text-lg hover:shadow-2xl hover:scale-105 transition-all flex items-center justify-center gap-3"
              >
                Start Free Trial
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>

              <div className="flex items-center justify-center gap-4 text-gray-600">
                <div className="hidden sm:block h-6 w-px bg-gray-300" />
                <span>or</span>
                <div className="hidden sm:block h-6 w-px bg-gray-300" />
              </div>

              <Link
                href="/platform"
                className="px-8 py-4 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold text-lg hover:border-blue-600 hover:text-blue-600 hover:shadow-lg transition-all text-center"
              >
                Explore Platform Features
              </Link>
            </div>

            <p className="mt-6 text-gray-500 text-sm">
              Free 14-day trial • No setup fees • Cancel anytime
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
