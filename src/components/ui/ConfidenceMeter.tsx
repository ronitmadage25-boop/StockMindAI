"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/utils";

interface ConfidenceMeterProps {
  value: number; // 0-100
  size?: number;
  strokeWidth?: number;
  className?: string;
  label?: string;
  showLabel?: boolean;
}

export default function ConfidenceMeter({
  value,
  size = 120,
  strokeWidth = 8,
  className,
  label = "Confidence",
  showLabel = true,
}: ConfidenceMeterProps) {
  const circleRef = useRef<SVGCircleElement>(null);
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  const getColor = (v: number) => {
    if (v >= 80) return "#10B981";
    if (v >= 60) return "#007BFF";
    if (v >= 40) return "#F59E0B";
    return "#EF4444";
  };

  const color = getColor(value);

  useEffect(() => {
    const circle = circleRef.current;
    if (!circle) return;
    circle.style.strokeDashoffset = `${circumference}`;
    requestAnimationFrame(() => {
      circle.style.transition = "stroke-dashoffset 1.2s cubic-bezier(0.34, 1.56, 0.64, 1)";
      circle.style.strokeDashoffset = `${offset}`;
    });
  }, [value, offset, circumference]);

  return (
    <div className={cn("flex flex-col items-center gap-2", className)}>
      <div className="relative" style={{ width: size, height: size }}>
        <svg
          width={size}
          height={size}
          className="confidence-ring"
          style={{ filter: `drop-shadow(0 0 8px ${color}60)` }}
        >
          {/* Background circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth={strokeWidth}
          />
          {/* Progress circle */}
          <circle
            ref={circleRef}
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference}
          />
        </svg>

        {/* Center text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span
            className="font-bold leading-none"
            style={{
              fontSize: size * 0.22,
              color,
              fontFamily: "var(--font-space-grotesk)",
            }}
          >
            {value}%
          </span>
        </div>
      </div>

      {showLabel && (
        <span className="text-xs font-medium text-white/40 uppercase tracking-widest">
          {label}
        </span>
      )}
    </div>
  );
}
