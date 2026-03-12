"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import ScrollReveal from "./ScrollReveal";

const portfolioItems = [
  {
    title: "Real Estate Photography",
    category: "Photography",
    image:
      "https://static.wixstatic.com/media/beac4a_3fbd6978a07c4e4bb0835ca17134a5b0~mv2.jpg/v1/fill/w_960,h_640,al_c,q_85,enc_avif,quality_auto/18136559881256729.jpg",
  },
  {
    title: "Aerial Property View",
    category: "Drone",
    image:
      "https://static.wixstatic.com/media/beac4a_0d57fb5211d4474a8e188d0b2f7804dd~mv2.jpg/v1/fill/w_960,h_640,al_c,q_85,enc_avif,quality_auto/18162164272202860.jpg",
  },
  {
    title: "Interior Showcase",
    category: "Photography",
    image:
      "https://static.wixstatic.com/media/beac4a_cc949720b75a4905a0278f3cbe33d7e9~mv2.jpg/v1/fill/w_960,h_640,al_c,q_85,enc_avif,quality_auto/beac4a_cc949720b75a4905a0278f3cbe33d7e9~mv2.jpg",
  },
  {
    title: "Luxury Home Video",
    category: "Videography",
    image:
      "https://static.wixstatic.com/media/beac4a_24a123ca7f27482ebb708979b57395b4~mv2.jpg/v1/fill/w_960,h_640,al_c,q_85,enc_avif,quality_auto/18230093275114547.jpg",
  },
  {
    title: "Residential Property",
    category: "Photography",
    image:
      "https://static.wixstatic.com/media/beac4a_ab9eb3e7f55c41d9bc6915c50fe5e5e1~mv2.jpg/v1/fill/w_960,h_640,al_c,q_85,enc_avif,quality_auto/18028236127305875.jpg",
  },
  {
    title: "Premium Listing",
    category: "3D Tour",
    image:
      "https://static.wixstatic.com/media/beac4a_e71cd7ead2474839aea43f46c3722083~mv2.jpg/v1/fill/w_960,h_640,al_c,q_85,enc_avif,quality_auto/17988663982485528.jpg",
  },
];

export default function Portfolio() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const x1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const x2 = useTransform(scrollYProgress, [0, 1], [0, 100]);

  return (
    <section id="portfolio" ref={sectionRef} className="relative py-32 lg:py-44 overflow-hidden">
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <ScrollReveal>
            <p className="text-brand text-sm font-medium tracking-[0.3em] uppercase mb-4">
              Portfolio
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
              Our work
              <span className="block text-white/40">speaks volumes.</span>
            </h2>
          </ScrollReveal>
        </div>
      </div>

      {/* Parallax gallery rows */}
      <div className="space-y-6 max-w-[120rem] mx-auto">
        {/* Row 1 - moves left */}
        <motion.div style={{ x: x1 }} className="flex gap-6 px-6">
          {portfolioItems.slice(0, 3).map((item, i) => (
            <div
              key={item.title}
              className="relative flex-shrink-0 w-[400px] md:w-[500px] lg:w-[600px] group"
            >
              <div className="relative overflow-hidden rounded-2xl aspect-[3/2]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-brand text-xs tracking-[0.2em] uppercase mb-1">
                    {item.category}
                  </p>
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                </div>
              </div>
            </div>
          ))}
          {/* Duplicate for seamless feel */}
          {portfolioItems.slice(0, 3).map((item) => (
            <div
              key={`dup-${item.title}`}
              className="relative flex-shrink-0 w-[400px] md:w-[500px] lg:w-[600px] group"
            >
              <div className="relative overflow-hidden rounded-2xl aspect-[3/2]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-brand text-xs tracking-[0.2em] uppercase mb-1">
                    {item.category}
                  </p>
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Row 2 - moves right */}
        <motion.div style={{ x: x2 }} className="flex gap-6 px-6 -ml-48">
          {portfolioItems.slice(3).map((item) => (
            <div
              key={item.title}
              className="relative flex-shrink-0 w-[400px] md:w-[500px] lg:w-[600px] group"
            >
              <div className="relative overflow-hidden rounded-2xl aspect-[3/2]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-brand text-xs tracking-[0.2em] uppercase mb-1">
                    {item.category}
                  </p>
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                </div>
              </div>
            </div>
          ))}
          {portfolioItems.slice(3).map((item) => (
            <div
              key={`dup-${item.title}`}
              className="relative flex-shrink-0 w-[400px] md:w-[500px] lg:w-[600px] group"
            >
              <div className="relative overflow-hidden rounded-2xl aspect-[3/2]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-brand text-xs tracking-[0.2em] uppercase mb-1">
                    {item.category}
                  </p>
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Product videos section */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 mt-24">
        <ScrollReveal>
          <div className="text-center">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Product & Commercial Videos
            </h3>
            <p className="text-white/40 font-light max-w-xl mx-auto">
              From Crown Royal product shoots to Coffee brand commercials — we
              bring your product&apos;s story to life with cinematic quality.
            </p>
            <a
              href="https://www.youtube.com/channel/UCGirL8A_YPvK6xqcwZX_1JQ"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-8 px-6 py-3 border border-white/20 rounded-full text-sm text-white/70 hover:text-white hover:bg-white/10 transition-all duration-300"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814z" />
                <path fill="#000" d="M9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
              Watch on YouTube
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
