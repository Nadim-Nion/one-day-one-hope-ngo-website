import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Heart } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { slides } from "../data";
export const Hero = ({ watch }: { watch: () => void }) => {
  const [i, set] = useState(0),
    layer = useRef<HTMLDivElement>(null);
  const slide = slides[i];
  useEffect(() => {
    let disposed = false,
      clean = () => {};
    const start = async () => {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (disposed) return;
      gsap.registerPlugin(ScrollTrigger);
      const ctx = gsap.context(() => {
        gsap.to(layer.current, {
          yPercent: 16,
          ease: "none",
          scrollTrigger: {
            trigger: "#Home",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });
      clean = () => ctx.revert();
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start);
    return () => {
      disposed = true;
      clean();
      window.removeEventListener("load", start);
    };
  }, []);
  return (
    <section id="Home" aria-label="Highlights">
      <div className="layer" ref={layer}>
        <img
          key={i}
          className={"slide s" + i}
          src={slide.src}
          alt={slide.alt}
          fetchPriority="high"
        />
      </div>
      <div className="shade" />
      <div className="wrap relative">
        <div aria-live="polite">
          <motion.div
            key={i}
            initial={false}
            animate={{ opacity: 1 }}
            className="copy"
          >
            <div className="eyebrow flex gap-3 items-center">
              <Heart size={20} fill="currentColor" />
              Volunteer-led in Bangladesh
            </div>
            <h1>
              {slide.lines[0]}
              <br />
              <span>
                {slide.lines[1]}
                <svg viewBox="0 0 400 26" aria-hidden="true">
                  <path
                    d="M3 22Q150 -10 382 8L398 14Q155 4 3 25Z"
                    fill="currentColor"
                  />
                </svg>
              </span>
            </h1>
            <p>{slide.copy}</p>
          </motion.div>
        </div>
        {/* <div className="flex items-center gap-6 flex-wrap">
          <a href="#Programs" className="pill yellow">
            Explore programs <ArrowRight />
          </a>
          <button className="story flex items-center gap-3" onClick={watch}>
            <span>
              <Play size={16} fill="currentColor" />
            </span>
            Watch our story
          </button>
        </div> */}

        <div className="flex flex-wrap items-center gap-5">
          {/* Primary Button */}
          <a href="#Volunteer" className="pill yellow">
            Become a Volunteer
            <ArrowRight size={18} aria-hidden="true" />
          </a>

          {/* Secondary Button */}
          <a href="#Programs" className="story flex items-center gap-2">
            Explore Our Work
            <ArrowRight size={18} aria-hidden="true" />
          </a>
        </div>
        
        <div className="controls flex items-center gap-3">
          <b>0{i + 1}</b>
          <div>
            <i style={{ width: ((i + 1) * 100) / 3 + "%" }} />
          </div>
          03
          <button aria-label="Previous slide" onClick={() => set((i + 2) % 3)}>
            <ArrowLeft />
          </button>
          <button aria-label="Next slide" onClick={() => set((i + 1) % 3)}>
            <ArrowRight />
          </button>
        </div>
      </div>
      <svg
        className="edge"
        preserveAspectRatio="none"
        viewBox="0 0 1440 48"
        aria-hidden="true"
      >
        <path fill="currentColor" d="M0 14Q340 59 760 26T1440 15V48H0Z" />
      </svg>
    </section>
  );
};
