"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Sarah Chen",
    role: "Head of Product, NovaTech",
    company: "Tech Startup",
    content:
      "ManufacturerConnect reduced our sourcing time by 70%. The AI matching found us a perfect manufacturer in Vietnam that we never would have discovered otherwise.",
    avatar: "SC",
    rating: 5,
  },
  {
    id: 2,
    name: "Michael Rodriguez",
    role: "Operations Director",
    company: "Global Retail Brand",
    content:
      "The platform transformed how we manage our manufacturing pipeline. Real-time updates and secure document sharing have eliminated countless emails and spreadsheets.",
    avatar: "MR",
    rating: 5,
  },
  {
    id: 3,
    name: "James Wilson",
    role: "Founder & CEO",
    company: "EcoGoods",
    content:
      "As a sustainability-focused brand, finding manufacturers with the right certifications was challenging. This platform made it effortless.",
    avatar: "JW",
    rating: 5,
  },
  {
    id: 4,
    name: "Lisa Wang",
    role: "Supply Chain Manager",
    company: "Fashion Retailer",
    content:
      "The AI assistant helped us create better briefs and specifications. We saw a 40% improvement in proposal quality from manufacturers.",
    avatar: "LW",
    rating: 4,
  },
  {
    id: 5,
    name: "Robert Kim",
    role: "Manufacturing Director",
    company: "Precision Parts Inc.",
    content:
      "The platform brought us consistent, high-quality leads. We've grown our business by 200% in the last year thanks to ManufacturerConnect.",
    avatar: "RK",
    rating: 5,
  },
];

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  return (
    <section className="py-24 px-4 bg-linear-to-br from-blue-50 to-purple-50">
      <div className="container mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6">
              Trusted by{" "}
              <span className="bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Industry Leaders
              </span>
            </h2>
            <p className="text-xl text-gray-600">
              See how brands and manufacturers are transforming their operations
            </p>
          </motion.div>
        </div>

        <div className="relative max-w-6xl mx-auto">
          {/* Navigation Buttons */}
          <button
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-12 z-10 p-3 bg-white rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all"
          >
            <ChevronLeft className="w-6 h-6 text-gray-700" />
          </button>

          <button
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-12 z-10 p-3 bg-white rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all"
          >
            <ChevronRight className="w-6 h-6 text-gray-700" />
          </button>

          {/* Testimonials Carousel */}
          <div className="overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                className="bg-white rounded-3xl shadow-2xl p-8 md:p-12"
              >
                <Quote className="w-12 h-12 text-blue-200 mb-8" />

                <div className="grid lg:grid-cols-3 gap-12 items-center">
                  <div className="lg:col-span-2">
                    <p className="text-2xl md:text-3xl font-medium text-gray-900 leading-relaxed mb-8">
                      "{testimonials[currentIndex].content}"
                    </p>

                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-linear-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center text-white text-xl font-bold">
                        {testimonials[currentIndex].avatar}
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">
                          {testimonials[currentIndex].name}
                        </div>
                        <div className="text-gray-600">
                          {testimonials[currentIndex].role}
                        </div>
                        <div className="text-sm text-gray-500 mt-1">
                          {testimonials[currentIndex].company}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    {/* Stats */}
                    <div className="bg-linear-to-br from-blue-50 to-purple-50 rounded-2xl p-6">
                      <div className="text-5xl font-bold text-blue-600 mb-2">
                        96%
                      </div>
                      <div className="text-gray-700">Customer Satisfaction</div>
                    </div>

                    <div className="bg-linear-to-br from-green-50 to-emerald-50 rounded-2xl p-6">
                      <div className="text-5xl font-bold text-green-600 mb-2">
                        70%
                      </div>
                      <div className="text-gray-700">Faster Sourcing</div>
                    </div>

                    <div className="bg-linear-to-br from-purple-50 to-pink-50 rounded-2xl p-6">
                      <div className="text-5xl font-bold text-purple-600 mb-2">
                        40%
                      </div>
                      <div className="text-gray-700">Cost Reduction</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Indicators */}
          <div className="flex justify-center gap-3 mt-12">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentIndex
                    ? "bg-blue-600 w-8"
                    : "bg-gray-300 hover:bg-gray-400"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
