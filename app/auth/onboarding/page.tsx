// app/auth/onboarding/page.tsx
"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { BrandOnboarding } from "@/components/onboarding/brand-onboarding";
import { ManufacturerOnboarding } from "@/components/onboarding/manufacturer-onboarding";
import { motion } from "framer-motion";
import { Building2, Factory, ArrowLeft, Loader2 } from "lucide-react";
import Link from "next/link";

export default function OnboardingPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [step, setStep] = useState<"type" | "brand" | "manufacturer">("type");
  const [userType, setUserType] = useState<"brand" | "manufacturer" | null>(
    null
  );
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const type = searchParams.get("type") as "brand" | "manufacturer";
    if (type && ["brand", "manufacturer"].includes(type)) {
      setUserType(type);
      setStep(type);
    }
  }, [searchParams]);

  const handleUserTypeSelect = (type: "brand" | "manufacturer") => {
    setUserType(type);
    setStep(type);
  };

  const handleBrandComplete = async (data: any) => {
    setLoading(true);
    try {
      const response = await fetch("/api/onboarding/brand", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        router.push("/dashboard/brand");
      } else {
        throw new Error("Brand onboarding failed");
      }
    } catch (error) {
      console.error("Onboarding error:", error);
      setLoading(false);
    }
  };

  const handleManufacturerComplete = async (data: any) => {
    setLoading(true);
    try {
      const response = await fetch("/api/onboarding/manufacturer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        router.push("/dashboard/manufacturer");
      } else {
        throw new Error("Manufacturer onboarding failed");
      }
    } catch (error) {
      console.error("Onboarding error:", error);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-blue-50 p-4">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="py-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to home
          </Link>
        </div>

        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex items-center justify-center gap-4 mb-4">
            {["type", "profile", "complete"].map((s, index) => (
              <div key={s} className="flex items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium
                  ${
                    step === s
                      ? "bg-blue-600 text-white"
                      : index <
                        (step === "type" ? 0 : step === userType ? 1 : 2)
                      ? "bg-green-500 text-white"
                      : "bg-gray-200 text-gray-600"
                  }`}
                >
                  {index + 1}
                </div>
                {index < 2 && (
                  <div
                    className={`w-16 h-1 ${
                      index < (step === "type" ? 0 : 1)
                        ? "bg-green-500"
                        : "bg-gray-200"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-600">
              {step === "type"
                ? "Select account type"
                : step === "brand"
                ? "Complete brand profile"
                : "Complete manufacturer profile"}
            </p>
          </div>
        </div>

        {/* Loading Overlay */}
        {loading && (
          <div className="fixed inset-0 bg-white/80 backdrop-blur-sm z-50 flex items-center justify-center">
            <div className="text-center">
              <Loader2 className="w-12 h-12 text-blue-600 animate-spin mx-auto mb-4" />
              <p className="text-gray-700">Setting up your account...</p>
            </div>
          </div>
        )}

        {/* Content */}
        <div className="max-w-4xl mx-auto">
          {step === "type" ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-12"
            >
              <div className="text-center">
                <h1 className="text-4xl font-bold mb-4">
                  Welcome to ManufacturerConnect
                </h1>
                <p className="text-xl text-gray-600">
                  Let's set up your account
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {/* Brand Option */}
                <motion.div
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="group cursor-pointer"
                  onClick={() => handleUserTypeSelect("brand")}
                >
                  <div className="bg-white rounded-2xl p-8 border-2 border-gray-200 group-hover:border-blue-500 group-hover:shadow-2xl transition-all h-full">
                    <div className="inline-flex p-4 bg-blue-50 rounded-xl mb-6 group-hover:bg-blue-100">
                      <Building2 className="w-8 h-8 text-blue-600" />
                    </div>

                    <h3 className="text-2xl font-bold mb-4">I'm a Brand</h3>
                    <p className="text-gray-600 mb-6">
                      Looking to manufacture products. I need to find verified
                      manufacturers, create briefs, and manage production.
                    </p>

                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full" />
                        <span className="text-sm">
                          Create manufacturing briefs
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full" />
                        <span className="text-sm">
                          Find AI-matched manufacturers
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full" />
                        <span className="text-sm">
                          Manage production pipeline
                        </span>
                      </div>
                    </div>

                    <div className="mt-8 pt-6 border-t border-gray-100">
                      <button className="w-full py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700">
                        Continue as Brand
                      </button>
                    </div>
                  </div>
                </motion.div>

                {/* Manufacturer Option */}
                <motion.div
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="group cursor-pointer"
                  onClick={() => handleUserTypeSelect("manufacturer")}
                >
                  <div className="bg-white rounded-2xl p-8 border-2 border-gray-200 group-hover:border-green-500 group-hover:shadow-2xl transition-all h-full">
                    <div className="inline-flex p-4 bg-green-50 rounded-xl mb-6 group-hover:bg-green-100">
                      <Factory className="w-8 h-8 text-green-600" />
                    </div>

                    <h3 className="text-2xl font-bold mb-4">
                      I'm a Manufacturer
                    </h3>
                    <p className="text-gray-600 mb-6">
                      Offering manufacturing services. I want to find quality
                      projects, showcase capabilities, and grow my business.
                    </p>

                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full" />
                        <span className="text-sm">
                          Showcase capabilities & certifications
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full" />
                        <span className="text-sm">
                          Get matched with relevant briefs
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full" />
                        <span className="text-sm">
                          Manage proposals & projects
                        </span>
                      </div>
                    </div>

                    <div className="mt-8 pt-6 border-t border-gray-100">
                      <button className="w-full py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700">
                        Continue as Manufacturer
                      </button>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ) : userType === "brand" ? (
            <BrandOnboarding
              onComplete={handleBrandComplete}
              onBack={() => setStep("type")}
            />
          ) : userType === "manufacturer" ? (
            <ManufacturerOnboarding
              onComplete={handleManufacturerComplete}
              onBack={() => setStep("type")}
            />
          ) : null}
        </div>
      </div>
    </div>
  );
}
