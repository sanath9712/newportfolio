"use client";

import { MotionConfig, motion } from "motion/react";

const view = { once: true, amount: 0.5 } as const;

/* Load above the line is sent out to Lambda. */
export default function BurstChart() {
  const load = [38, 52, 46, 70, 118, 150, 136, 96, 58, 44];
  return (
    <MotionConfig reducedMotion="user">
      <svg
        viewBox="0 0 320 200"
        role="img"
        aria-label="Load over time, with the spike above capacity sent to AWS Lambda"
      >
        {load.map((h, i) => (
          <g key={i} transform={`translate(${2 + i * 32} 0)`}>
            <rect y={196 - Math.min(h, 84)} width="26" height={Math.min(h, 84)} rx="3" className="main" />
            {h > 84 && (
              <motion.rect
                y={106 - (h - 84)}
                width="26"
                height={h - 84}
                rx="3"
                className="hot"
                initial={{ y: 12 }}
                whileInView={{ y: 0 }}
                viewport={view}
                transition={{ delay: i * 0.05, type: "spring", stiffness: 160, damping: 14 }}
              />
            )}
          </g>
        ))}
        <path d="M0 109h320" className="wire" strokeDasharray="4 5" />
        <text x="2" y="100">
          Flink capacity
        </text>
        <text x="152" y="56" textAnchor="end">
          Sent to Lambda
        </text>
      </svg>
    </MotionConfig>
  );
}
