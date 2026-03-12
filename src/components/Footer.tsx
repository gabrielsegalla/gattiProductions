"use client";

import ScrollReveal from "./ScrollReveal";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] bg-surface">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xl font-bold tracking-tight text-white">
                GATTI
              </span>
              <span className="text-xs font-light tracking-[0.3em] text-white/50 uppercase">
                Productions
              </span>
            </div>
            <p className="text-sm text-white/40 leading-relaxed font-light max-w-xs">
              Full-service Real Estate Media Company. Creating emotion through
              exceptional visual storytelling.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-sm font-semibold text-white/70 mb-4 tracking-wide uppercase">
              Services
            </h4>
            <ul className="space-y-3">
              {[
                "Photography",
                "Videography",
                "Aerial Drone",
                "3D Virtual Tours",
                "Business Headshots",
                "Floor Plans",
              ].map((link) => (
                <li key={link}>
                  <a
                    href="#services"
                    className="text-sm text-white/40 hover:text-brand transition-colors duration-300"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-sm font-semibold text-white/70 mb-4 tracking-wide uppercase">
              Connect
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://www.instagram.com/gatti_productions/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/40 hover:text-brand transition-colors duration-300"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="https://www.facebook.com/Gatti_Productions-108531971031199"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/40 hover:text-brand transition-colors duration-300"
                >
                  Facebook
                </a>
              </li>
              <li>
                <a
                  href="https://www.youtube.com/channel/UCGirL8A_YPvK6xqcwZX_1JQ"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/40 hover:text-brand transition-colors duration-300"
                >
                  YouTube
                </a>
              </li>
              <li>
                <a
                  href="https://gattiproductions.v2.gofullframe.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/40 hover:text-brand transition-colors duration-300"
                >
                  Book Online
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-white/[0.06] flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/30">
            &copy; {new Date().getFullYear()} Gatti Productions. All rights
            reserved.
          </p>
          <p className="text-xs text-white/20">
            Crafted with precision and passion
          </p>
        </div>
      </div>
    </footer>
  );
}
