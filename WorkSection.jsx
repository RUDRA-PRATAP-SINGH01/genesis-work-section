import React, { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import WorkItem from "./WorkItem";
import CanvasAnimation from "./CanvasAnimation";

gsap.registerPlugin(ScrollTrigger);

const WorkSection = () => {
  const sectionRef = useRef(null);
  const containerRef = useRef(null);
  const sceneRef = useRef(null);
  const titleRef = useRef(null);
  const maskRef = useRef(null);
  const [works, setWorks] = useState([]);

  // Mock data - replace with your actual data
  useEffect(() => {
    const dummyWorks = Array.from({ length: 14 }, (_, i) => ({
      id: `dummy-${i + 1}`,
      caption: `Dummy Project ${i + 1}`,
      site: "https://example.com",
      videoSrc: "/videos/dummy.mp4",
    }));
    setWorks(dummyWorks);
  }, []);

  // GSAP Animations
  useEffect(() => {
    if (
      !sectionRef.current ||
      !containerRef.current ||
      !sceneRef.current ||
      !maskRef.current
    )
      return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 25%",
        end: "bottom 75%",
        scrub: 1,
      },
    });

    // Mask animation
    tl.fromTo(
      maskRef.current,
      { scale: 1 },
      { scale: 10, duration: 0.75, ease: "power4.in" },
      0
    );

    // Scene animation
    tl.fromTo(
      sceneRef.current,
      { scale: 0.75 },
      { scale: 1, duration: 0.75, ease: "power3.in" },
      0
    );

    // Container clip path
    tl.fromTo(
      containerRef.current,
      { clipPath: "inset(0 1rem)" },
      { clipPath: "inset(0 0rem)", duration: 0.75, ease: "power3.in" },
      0
    );

    // Work items animation
    tl.fromTo(
      ".work-item",
      { attr: { progress: 1 } },
      { attr: { progress: -1 }, ease: "slow(0.15, 0.6)", stagger: 0.25 },
      0.75
    );

    return () => {
      tl.kill();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [works]);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative z-20 bg-primary before:absolute before:top-0 before:left-0 before:w-full before:h-px before:bg-secondary before:z-20"
      style={{ height: `${works.length * 50}vh` }}
    >
      {/* Mask */}
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden pointer-events-none">
        <div
          ref={maskRef}
          className="absolute top-0 left-0 w-full h-full will-change-transform"
        >
          <svg className="absolute top-0 left-0 w-full h-full">
            <path
              className="fill-primary evenodd stroke-secondary stroke-[1px]"
              d=""
            />
            <path
              className="fill-primary evenodd stroke-secondary stroke-[1px] will-change-transform"
              d=""
            />
            <path className="fill-none stroke-secondary stroke-[1px]" d="" />
          </svg>
        </div>
      </div>

      {/* Content */}
      <div ref={containerRef} className="relative h-full clip-path-inset">
        <div
          ref={containerRef}
          className="fixed top-0 left-0 w-full h-full bg-secondary text-primary will-change-[clip-path,transform] flex flex-col justify-center items-center"
        >
          {/* Title */}
          <h2
            ref={titleRef}
            className="w-[0.7em] opacity-0 break-all text-center uppercase"
            style={{
              fontSize: "min(18.75rem, 25vh)",
              lineHeight: 1,
              fontFamily: "var(--font-bigger)",
              fontWeight: 700,
            }}
          >
            <span className="flex flex-col justify-center items-center m-[0.075em_0_-0.125em] leading-[0.85]">
              {["W", "O", "R", "K"].map((letter, i) => (
                <span key={i} className="title-letter">
                  {letter}
                </span>
              ))}
            </span>
          </h2>

          {/* Work items */}
          <div
            ref={sceneRef}
            className="absolute top-0 left-0 w-full h-full z-20 will-change-transform"
            style={{ perspective: "40rem" }}
          >
            {works.map((work, index) => (
              <WorkItem
                key={work.id}
                className="work-item"
                caption={work.caption}
                site={work.site}
                src={work.videoSrc}
                index={String(index).padStart(4, "0")}
                total={String(works.length).padStart(2, "0")}
              />
            ))}
          </div>

          {/* Canvas animation */}
          <CanvasAnimation />
        </div>
      </div>
    </section>
  );
};

export default WorkSection;
