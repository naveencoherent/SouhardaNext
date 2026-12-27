"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";

type TickerColor = "default" | "blue" | "red" | "emerald" | "amber";
type TickerSize = "xs" | "sm" | "base" | "lg";

interface TickerItem {
  text: string;
  href?: string;
  color?: TickerColor;
  size?: TickerSize;
}

const COLOR_CLASSES: Record<TickerColor, string> = {
  default: "text-slate-800 hover:text-blue-700",
  blue: "text-blue-700 hover:text-blue-900",
  red: "text-red-600 hover:text-red-800",
  emerald: "text-emerald-700 hover:text-emerald-900",
  amber: "text-amber-700 hover:text-amber-900",
};

const SIZE_CLASSES: Record<TickerSize, string> = {
  xs: "text-xs",
  sm: "text-sm",
  base: "text-base",
  lg: "text-lg",
};

const TICKER_ITEMS: TickerItem[] = [
  {
    text: "ಸಹಕಾರ ಮತ್ತು ಬ್ಯಾಂಕಿಂಗ್ ಮೇನೇಜ್ ಮೆಂಟ್ ಡಿಪ್ಲೊಮೋ ಕೋರ್ಸ್ ನ ವಿವರ ",
    href: "/education",
    color: "blue",
    size: "base",
  },
  /*
  {
    text: "25ನೇ ವಾರ್ಷಿಕ ಸಾಮಾನ್ಯ ಸಭೆಯ ಪ್ರಕಟಣೆಗಳು ಮತ್ತು ಸುತ್ತೋಲೆಗಳು",
    href: "/regulatory/circulars",
    color: "red",
    size: "base",
  },
  {
    text: "Latest notices & compliance updates under the Karnataka Souharda Sahakari Act, 1997",
    href: "/regulatory/orders",
    color: "default",
    size: "sm",
  },
  */
];

function getItemClasses(item: TickerItem) {
  const colorClass = COLOR_CLASSES[item.color ?? "default"];
  const sizeClass = SIZE_CLASSES[item.size ?? "sm"];
  return `${colorClass} ${sizeClass} font-medium`;
}

export default function AnnouncementTicker() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [travelDistance, setTravelDistance] = useState({
    startX: 1000,
    endX: -400,
  });

  useEffect(() => {
    const updateBounds = () => {
      const containerWidth = containerRef.current?.clientWidth ?? 0;
      const trackWidth = trackRef.current?.scrollWidth ?? 0;
      if (containerWidth > 0) {
        setTravelDistance({
          startX: containerWidth,
          endX: -trackWidth,
        });
      }
    };

    updateBounds();
    window.addEventListener("resize", updateBounds);
    return () => window.removeEventListener("resize", updateBounds);
  }, []);

  if (TICKER_ITEMS.length === 0) return null;

  return (
    <div className="w-full mt-4 text-slate-800 overflow-hidden">
      <style jsx>{`
        @keyframes fullLaneTicker {
          0% {
            transform: translateX(var(--ticker-start, 1000px));
          }
          100% {
            transform: translateX(var(--ticker-end, -400px));
          }
        }
        .ticker-track {
          display: flex;
          width: max-content;
          animation: fullLaneTicker 30s linear infinite;
          will-change: transform;
        }
        .ticker-wrap:hover .ticker-track {
          animation-play-state: paused;
        }
      `}</style>

      <div className="ticker-wrap max-w-7xl mx-auto py-1.5 px-3 sm:px-6 lg:px-8">
        <div ref={containerRef} className="relative overflow-hidden">
          <div
            ref={trackRef}
            className="ticker-track items-center gap-8"
            style={
              {
                "--ticker-start": `${travelDistance.startX}px`,
                "--ticker-end": `${travelDistance.endX}px`,
              } as React.CSSProperties
            }
          >
            {TICKER_ITEMS.map((item, index) => (
              <span
                key={index}
                className="inline-flex items-center gap-8 whitespace-nowrap"
              >
                {item.href ? (
                  <Link
                    href={item.href}
                    className={`${getItemClasses(item)} hover:underline`}
                  >
                    {item.text}
                  </Link>
                ) : (
                  <span className={getItemClasses(item)}>{item.text}</span>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}