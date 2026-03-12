"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import ScrollReveal from "./ScrollReveal";

export default function About() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], [80, -80]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-32 lg:py-44 overflow-hidden"
    >
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-surface to-black" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Text */}
          <div>
            <ScrollReveal>
              <p className="text-brand text-sm font-medium tracking-[0.3em] uppercase mb-4">
                About Us
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05]">
                Creating emotion
                <span className="block text-white/40">through media.</span>
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <p className="mt-8 text-lg text-white/50 leading-relaxed font-light">
                I&apos;m a freelance video creator and I love my job. Creating
                emotion through videos is my passion. I understand the
                importance of video marketing — 80% of why people buy products
                is based on emotion.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <p className="mt-6 text-lg text-white/50 leading-relaxed font-light">
                Your brand is incredibly important. My goal as your media
                creator is to produce custom content for your brand that will
                make individuals feel the true emotion you want to portray —
                helping them feel connected and want your product.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.4}>
              <div className="mt-10 flex items-center gap-8">
                <div>
                  <p className="text-3xl font-bold text-brand">100+</p>
                  <p className="text-sm text-white/40 mt-1">Projects Done</p>
                </div>
                <div className="w-px h-12 bg-white/10" />
                <div>
                  <p className="text-3xl font-bold text-brand">4K</p>
                  <p className="text-sm text-white/40 mt-1">Quality Footage</p>
                </div>
                <div className="w-px h-12 bg-white/10" />
                <div>
                  <p className="text-3xl font-bold text-brand">24h</p>
                  <p className="text-sm text-white/40 mt-1">Fast Delivery</p>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Image with parallax */}
          <ScrollReveal direction="right" delay={0.2}>
            <motion.div className="relative" style={{ y: imgY }}>
              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src="https://static.wixstatic.com/media/b07f695d55f64ed28b5115a245c1fb18.jpg/v1/fill/w_888,h_648,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Vlogger%20Equipment.jpg"
                  alt="Gatti Productions Equipment"
                  className="w-full h-[500px] lg:h-[600px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
              {/* Decorative accent */}
              <div className="absolute -bottom-4 -right-4 w-32 h-32 border border-brand/20 rounded-2xl -z-10" />
              <div className="absolute -top-4 -left-4 w-20 h-20 bg-brand/5 rounded-2xl -z-10" />
            </motion.div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
