"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ScrollReveal from "./ScrollReveal";

type TabKey = "photo" | "video" | "bundles";

const tabs: { key: TabKey; label: string }[] = [
  { key: "photo", label: "Photography" },
  { key: "video", label: "Video & Drone" },
  { key: "bundles", label: "Bundle & Save" },
];

const pricingData: Record<
  TabKey,
  {
    name: string;
    price: string;
    description: string;
    features: string[];
    popular?: boolean;
  }[]
> = {
  photo: [
    {
      name: "25-30 Photos",
      price: "$139",
      description: "Homes under 2,300 sqft",
      features: [
        "High Quality Editing",
        "Color Correction",
        "Sky Replacement",
        "Grass Enhancement",
        "MLS Ready Images",
        "Next Day Delivery",
      ],
    },
    {
      name: "30-50 Photos",
      price: "$175",
      description: "Homes 2,301-4,500 sqft",
      features: [
        "High Quality Editing",
        "Color Correction",
        "Sky Replacement",
        "Grass Enhancement",
        "MLS Ready Images",
        "Next Day Delivery",
      ],
      popular: true,
    },
    {
      name: "50-60 Photos",
      price: "$195",
      description: "Homes above 4,500 sqft",
      features: [
        "High Quality Editing",
        "Color Correction",
        "Sky Replacement",
        "Grass Enhancement",
        "MLS Ready Images",
        "Next Day Delivery",
      ],
    },
    {
      name: "Aerial Drone",
      price: "$99",
      description: "3-6 Drone Photos",
      features: [
        "Eagle Eye Perspective",
        "Property Lines",
        "Showcase Land & Views",
        "Lake Proximity",
      ],
    },
    {
      name: "3D Virtual Tour",
      price: "$199+",
      description: "Price depends on sqft",
      features: [
        "3D Walkthrough Tour",
        "$199 under 2,300sqft",
        "$239 2,301-4,800sqft",
        "$299 4,801+ sqft",
      ],
    },
    {
      name: "Floor Plans",
      price: "$45",
      description: "Schematic with Dimensions",
      features: [
        "Professional Layout",
        "Room Measurements",
        "Next Day Delivery",
      ],
    },
  ],
  video: [
    {
      name: "Drone Video",
      price: "$149",
      description: "Aerial drone footage",
      features: [
        "Drone Video",
        "Property Lines Overlay",
        "Agent Feature + Lines: $249",
      ],
    },
    {
      name: "Video Walkthrough",
      price: "$250+",
      description: "Full video tour",
      features: [
        "Interior/Exterior/Aerial",
        "4K Quality",
        "Next Day Delivery",
        "$250 under 2,300sqft",
        "$350 2,301-4,800sqft",
        "$450 3,801+ sqft",
      ],
      popular: true,
    },
    {
      name: "Reels",
      price: "$125+",
      description: "Social media ready",
      features: [
        "Interior/Exterior/Aerial",
        "4K Quality",
        "Next Day Delivery",
        "$125 under 2,300sqft",
        "$225 2,301-4,800sqft",
        "$325 4,801+ sqft",
      ],
    },
  ],
  bundles: [
    {
      name: "Photos + Drone",
      price: "$189+",
      description: "Best value starter",
      features: [
        "Interior/Exterior Photos",
        "Drone Aerial Photos",
        "$189 under 2,300sqft",
        "$225 2,301-4,800sqft",
        "$261 4,801+ sqft",
      ],
    },
    {
      name: "Photos + Video",
      price: "$295+",
      description: "Complete visual package",
      features: [
        "Interior/Exterior Photos",
        "Drone Photography",
        "Video Walkthrough",
        "$295 under 1,800sqft",
        "$350 1,801-3,800sqft",
        "$450 3,801-4,800sqft",
        "$550 4,801+ sqft",
      ],
      popular: true,
    },
    {
      name: "Photos + 3D Tour",
      price: "$350+",
      description: "Interactive experience",
      features: [
        "Interior/Exterior Photos",
        "Drone Photography",
        "3D Virtual Tour",
        "$350 under 2,300sqft",
        "$450 2,301-3,800sqft",
        "$500 3,801-4,800sqft",
      ],
    },
    {
      name: "All in One",
      price: "$550+",
      description: "Everything you need",
      features: [
        "Interior/Exterior Photos",
        "Drone Photography",
        "Video Walkthrough",
        "3D Virtual Tour",
        "$550 under 2,300sqft",
        "$650 2,301-3,800sqft",
        "$750 3,801-4,800sqft",
        "$850 4,801+ sqft",
      ],
    },
  ],
};

export default function Pricing() {
  const [activeTab, setActiveTab] = useState<TabKey>("photo");

  return (
    <section id="pricing" className="relative py-32 lg:py-44">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-surface-elevated/50 to-black" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <ScrollReveal>
            <p className="text-brand text-sm font-medium tracking-[0.3em] uppercase mb-4">
              Pricing
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
              Transparent pricing.
              <span className="block text-white/40">Real value.</span>
            </h2>
          </ScrollReveal>
        </div>

        {/* Tabs */}
        <ScrollReveal delay={0.2}>
          <div className="flex justify-center mb-16">
            <div className="inline-flex bg-surface-card border border-white/[0.06] rounded-full p-1.5">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`relative px-6 py-2.5 text-sm font-medium rounded-full transition-all duration-300 ${
                    activeTab === tab.key
                      ? "text-black"
                      : "text-white/50 hover:text-white"
                  }`}
                >
                  {activeTab === tab.key && (
                    <motion.div
                      layoutId="pricing-tab"
                      className="absolute inset-0 bg-brand rounded-full"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 30,
                      }}
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Pricing cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className={`grid grid-cols-1 md:grid-cols-2 ${
              pricingData[activeTab].length > 3
                ? "lg:grid-cols-3 xl:grid-cols-4"
                : "lg:grid-cols-3"
            } gap-6`}
          >
            {pricingData[activeTab].map((plan) => (
              <motion.div
                key={plan.name}
                whileHover={{ y: -4 }}
                className={`relative bg-surface-card border rounded-2xl p-8 flex flex-col ${
                  plan.popular
                    ? "border-brand/40 shadow-[0_0_40px_rgba(212,175,55,0.08)]"
                    : "border-white/[0.06]"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-brand text-black text-xs font-semibold rounded-full">
                    Popular
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="text-lg font-semibold mb-1">{plan.name}</h3>
                  <p className="text-sm text-white/40">{plan.description}</p>
                </div>

                <div className="mb-8">
                  <span className="text-4xl font-bold">{plan.price}</span>
                </div>

                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm text-white/50"
                    >
                      <svg
                        className="w-4 h-4 text-brand mt-0.5 shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>

                <a
                  href="https://gattiproductions.v2.gofullframe.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block text-center py-3 rounded-full text-sm font-semibold transition-all duration-300 hover:scale-105 ${
                    plan.popular
                      ? "bg-brand text-black hover:bg-brand-light"
                      : "border border-white/20 text-white hover:bg-white/10"
                  }`}
                >
                  Book Now
                </a>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Virtual staging callout */}
        <ScrollReveal delay={0.3}>
          <div className="mt-16 text-center">
            <p className="text-white/30 text-sm">
              Virtual Staging available at{" "}
              <span className="text-brand font-semibold">$35/photo</span> —
              Customized to your home style
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
