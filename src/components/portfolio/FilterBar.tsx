"use client";

import { motion } from "framer-motion";
import type { Category } from "@/data/projects";

const CATEGORIES: Array<"Todos" | Category> = [
  "Todos",
  "Websites",
  "Landing Pages",
  "E-commerce",
  "Branding",
  "Automation",
  "AI Systems",
];

interface FilterBarProps {
  active: string;
  onChange: (cat: string) => void;
}

export default function FilterBar({ active, onChange }: FilterBarProps) {
  return (
    <div className="flex flex-wrap gap-2 justify-center">
      {CATEGORIES.map((cat) => {
        const isActive = active === cat;
        return (
          <button
            key={cat}
            onClick={() => onChange(cat)}
            className="relative px-5 py-2 rounded-full text-sm font-medium transition-colors duration-200 outline-none"
            style={{
              color: isActive ? "#0d0d0d" : "#888",
              border: isActive ? "1px solid transparent" : "1px solid rgba(255,255,255,0.12)",
            }}
          >
            {isActive && (
              <motion.span
                layoutId="filter-pill"
                className="absolute inset-0 rounded-full bg-accent"
                style={{ boxShadow: "0 0 20px rgba(200,245,66,0.35)" }}
                transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
              />
            )}
            <span className="relative z-10">{cat}</span>
          </button>
        );
      })}
    </div>
  );
}
