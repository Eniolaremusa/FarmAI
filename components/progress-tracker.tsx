"use client";

import Link from "next/link";
import {
  ChartBar,
  Plant,
  Tree,
  X,
} from "@phosphor-icons/react";

export type ProgressStep = "farmland" | "field" | "projections";

interface ProgressTrackerProps {
  activeStep: ProgressStep;
}

const STEPS: {
  id: ProgressStep;
  label: string;
  icon: typeof Tree;
}[] = [
  { id: "farmland", label: "New farmland", icon: Tree },
  { id: "field", label: "Add first field", icon: Plant },
  { id: "projections", label: "Land projections", icon: ChartBar },
];

export function ProgressTracker({ activeStep }: ProgressTrackerProps) {
  return (
    <div className="flex w-full items-center justify-between border-b border-l border-r border-[#F5F5F5] bg-white px-8 py-5">
      <div className="flex items-center gap-3">
        {STEPS.map((step, index) => {
          const isActive = step.id === activeStep;
          const Icon = step.icon;
          const iconColor = isActive ? "#038B36" : "#A3A3A3";

          return (
            <div key={step.id} className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <Icon size={20} weight="fill" color={iconColor} />
                <span
                  style={{
                    fontSize: "15px",
                    lineHeight: "21px",
                    letterSpacing: "-0.15px",
                    color: isActive ? "#1A1A1A" : "#A3A3A3",
                    fontWeight: isActive ? 600 : 500,
                    whiteSpace: "nowrap",
                  }}
                >
                  {step.label}
                </span>
              </div>
              {index < STEPS.length - 1 && (
                <div className="h-px w-10 shrink-0 bg-[#F5F5F5]" />
              )}
            </div>
          );
        })}
      </div>
      <Link
        href="/farmland/new"
        aria-label="Close"
        className="flex shrink-0 items-center justify-center text-[#727272] no-underline hover:text-[#1A1A1A]"
      >
        <X size={20} weight="fill" color="#727272" />
      </Link>
    </div>
  );
}
