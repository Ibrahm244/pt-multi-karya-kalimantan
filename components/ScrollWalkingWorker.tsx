"use client";

import type { RefObject } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

export default function ScrollWalkingWorker({
  sectionRef,
}: {
  sectionRef: RefObject<HTMLElement | null>;
}) {
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 30,
    restDelta: 0.001,
  });

  // Horizontal movement: character walks across the section
  const x = useTransform(smoothProgress, [0, 1], ["-15%", "115%"]);

  // Walking cycle: map scroll progress to limb rotations
  const cycleCount = 4;
  const phase = useTransform(
    smoothProgress,
    (v) => v * cycleCount * Math.PI * 2
  );

  // Limb rotations derived from phase
  const legLeft = useTransform(phase, (p) => Math.sin(p) * 28);
  const legRight = useTransform(phase, (p) => Math.sin(p + Math.PI) * 28);
  const armLeft = useTransform(phase, (p) => Math.sin(p + Math.PI) * 22);
  const armRight = useTransform(phase, (p) => Math.sin(p) * 22);

  // Subtle body bob
  const bodyY = useTransform(phase, (p) => Math.abs(Math.sin(p)) * -3);

  return (
    <div
      className="absolute inset-0 overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      <motion.div
        className="absolute bottom-[12%] sm:bottom-[15%]"
        style={{ x }}
      >
        <motion.svg
          width="80"
          height="120"
          viewBox="0 0 80 120"
          fill="none"
          className="w-14 h-[84px] sm:w-[80px] sm:h-[120px] opacity-70"
          style={{ y: bodyY }}
        >
          {/* Safety Helmet */}
          <ellipse cx="40" cy="14" rx="18" ry="10" fill="#f5b942" />
          <rect x="22" y="12" width="36" height="6" rx="2" fill="#f5b942" />
          <rect x="20" y="16" width="40" height="3" rx="1.5" fill="#e0a830" />

          {/* Head */}
          <circle cx="40" cy="26" r="10" fill="#c4a882" />
          <circle
            cx="40"
            cy="26"
            r="10"
            stroke="#9aa8b8"
            strokeWidth="1.5"
            fill="none"
          />

          {/* Eyes */}
          <circle cx="36" cy="24" r="1.5" fill="#0f1c2b" />
          <circle cx="44" cy="24" r="1.5" fill="#0f1c2b" />

          {/* Smile */}
          <path
            d="M36 29 Q40 32 44 29"
            stroke="#0f1c2b"
            strokeWidth="1.2"
            fill="none"
            strokeLinecap="round"
          />

          {/* Safety Vest / Torso */}
          <rect x="28" y="36" width="24" height="32" rx="3" fill="#f5b942" />
          {/* Vest reflective stripes */}
          <rect x="28" y="46" width="24" height="3" fill="#eef1f5" opacity="0.8" />
          <rect x="28" y="56" width="24" height="3" fill="#eef1f5" opacity="0.8" />
          {/* Vest outline */}
          <rect
            x="28"
            y="36"
            width="24"
            height="32"
            rx="3"
            stroke="#9aa8b8"
            strokeWidth="1.2"
            fill="none"
          />

          {/* Left Arm */}
          <motion.g
            style={{ rotate: armLeft }}
            transformTemplate={({ rotate }) =>
              `rotate(${rotate}, 28, 40)`
            }
          >
            <rect x="18" y="38" width="10" height="28" rx="4" fill="#c4a882" />
            <rect
              x="18"
              y="38"
              width="10"
              height="28"
              rx="4"
              stroke="#9aa8b8"
              strokeWidth="1"
              fill="none"
            />
          </motion.g>

          {/* Right Arm with hammer */}
          <motion.g
            style={{ rotate: armRight }}
            transformTemplate={({ rotate }) =>
              `rotate(${rotate}, 52, 40)`
            }
          >
            <rect x="52" y="38" width="10" height="28" rx="4" fill="#c4a882" />
            <rect
              x="52"
              y="38"
              width="10"
              height="28"
              rx="4"
              stroke="#9aa8b8"
              strokeWidth="1"
              fill="none"
            />
            {/* Hammer handle */}
            <rect x="55" y="64" width="4" height="16" rx="1" fill="#8B7355" />
            {/* Hammer head */}
            <rect x="51" y="78" width="12" height="6" rx="1" fill="#5b6b7d" />
          </motion.g>

          {/* Left Leg */}
          <motion.g
            style={{ rotate: legLeft }}
            transformTemplate={({ rotate }) =>
              `rotate(${rotate}, 36, 68)`
            }
          >
            <rect x="30" y="68" width="12" height="30" rx="5" fill="#2f5c8a" />
            <rect
              x="30"
              y="68"
              width="12"
              height="30"
              rx="5"
              stroke="#9aa8b8"
              strokeWidth="1"
              fill="none"
            />
            {/* Boot */}
            <rect x="28" y="94" width="16" height="8" rx="3" fill="#0f1c2b" />
            <rect
              x="28"
              y="94"
              width="16"
              height="8"
              rx="3"
              stroke="#5b6b7d"
              strokeWidth="0.8"
              fill="none"
            />
          </motion.g>

          {/* Right Leg */}
          <motion.g
            style={{ rotate: legRight }}
            transformTemplate={({ rotate }) =>
              `rotate(${rotate}, 44, 68)`
            }
          >
            <rect x="38" y="68" width="12" height="30" rx="5" fill="#2f5c8a" />
            <rect
              x="38"
              y="68"
              width="12"
              height="30"
              rx="5"
              stroke="#9aa8b8"
              strokeWidth="1"
              fill="none"
            />
            {/* Boot */}
            <rect x="36" y="94" width="16" height="8" rx="3" fill="#0f1c2b" />
            <rect
              x="36"
              y="94"
              width="16"
              height="8"
              rx="3"
              stroke="#5b6b7d"
              strokeWidth="0.8"
              fill="none"
            />
          </motion.g>

          {/* Ground shadow */}
          <ellipse cx="40" cy="106" rx="20" ry="4" fill="#0a1628" opacity="0.3" />
        </motion.svg>
      </motion.div>
    </div>
  );
}
