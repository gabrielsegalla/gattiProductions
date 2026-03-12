"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import ScrollReveal from "./ScrollReveal";

const packages = [
  {
    name: "Single Image",
    price: "$59.99",
    features: [
      "1 Professional Photo",
      "1 Background",
      "1 Outfit",
      "Professional Editing",
    ],
  },
  {
    name: "Base Agent",
    price: "$159.99",
    features: [
      "2-3 Professional Headshots",
      "1-2 Professional Portraits",
      "1 Background, 1 Outfit",
      "1 Headshot with Logo/Contact",
      "1 Round Photo for Social Media",
    ],
    popular: true,
  },
  {
    name: "Deluxe Session",
    price: "$280",
    features: [
      "3-5 Professional Headshots",
      "3-5 Professional Portraits",
      "2 Backgrounds/Locations",
      "2 Outfits",
      "2 Headshots with Logo/Contact",
      "2 Round Photos for Social Media",
    ],
  },
  {
    name: "Executive",
    price: "$400",
    features: [
      "5-7 Professional Headshots",
      "5-7 Professional Portraits",
      "3-5 Backgrounds/Locations",
      "3-5 Outfit Changes",
      "3 Headshots with Logo/Contact",
      "3 Round Photos for Social Media",
    ],
  },
];

export default function Headshots() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section
      id="headshots"
      ref={sectionRef}
      className="relative py-32 lg:py-44 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-surface-elevated/30 to-black" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header with image */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <ScrollReveal>
              <p className="text-brand text-sm font-medium tracking-[0.3em] uppercase mb-4">
                Business Headshots
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05]">
                Build trust
                <span className="block text-white/40">
                  with your clients.
                </span>
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <p className="mt-8 text-lg text-white/50 leading-relaxed font-light">
                One of the number one essentials to gaining more clients is being
                trustworthy. In order to look trustworthy to someone you have
                never met, you must show your face and have a professional
                presence in the market and online.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.3}>
              <p className="mt-4 text-lg text-white/50 leading-relaxed font-light">
                We will assist you in building trust by providing top
                professional photos with high end professional editing.
              </p>
            </ScrollReveal>
          </div>

          <ScrollReveal direction="right" delay={0.2}>
            <motion.div style={{ y: imgY }} className="relative">
              <div className="overflow-hidden rounded-2xl">
                <img
                  src="https://static.wixstatic.com/media/beac4a_87ad68a822724e7a8282cb2e7c7d6ae8~mv2.jpg/v1/fill/w_600,h_800,al_c,q_85,enc_avif,quality_auto/beac4a_87ad68a822724e7a8282cb2e7c7d6ae8~mv2.jpg"
                  alt="Professional Business Headshot"
                  className="w-full h-[500px] object-cover object-top"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 border border-brand/20 rounded-2xl -z-10" />
            </motion.div>
          </ScrollReveal>
        </div>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {packages.map((pkg, i) => (
            <ScrollReveal key={pkg.name} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -4 }}
                className={`relative bg-surface-card border rounded-2xl p-8 h-full flex flex-col ${
                  pkg.popular
                    ? "border-brand/40 shadow-[0_0_40px_rgba(212,175,55,0.08)]"
                    : "border-white/[0.06]"
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-brand text-black text-xs font-semibold rounded-full">
                    Best Value
                  </div>
                )}

                <h3 className="text-lg font-semibold mb-1">{pkg.name}</h3>
                <div className="mb-6">
                  <span className="text-3xl font-bold">{pkg.price}</span>
                </div>

                <ul className="space-y-3 mb-8 flex-1">
                  {pkg.features.map((feature) => (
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
                  href="https://gattiproductions.hd.pics/Dashboard/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block text-center py-3 rounded-full text-sm font-semibold transition-all duration-300 hover:scale-105 ${
                    pkg.popular
                      ? "bg-brand text-black hover:bg-brand-light"
                      : "border border-white/20 text-white hover:bg-white/10"
                  }`}
                >
                  Book Now
                </a>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        {/* BLACK FRIDAY callout */}
        <ScrollReveal delay={0.2}>
          <div className="mt-16 text-center">
            <div className="inline-flex items-center gap-3 px-6 py-3 bg-brand/10 border border-brand/20 rounded-full">
              <span className="text-brand font-semibold text-sm">
                🔥 Ask about our seasonal specials
              </span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
