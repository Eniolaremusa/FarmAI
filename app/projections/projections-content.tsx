"use client";

import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";

import { AppHeader } from "@/components/app-header";
import { CropComparisonCharts } from "@/components/crop-comparison-charts";
import { CropDetailsCard } from "@/components/crop-details-card";
import { PageFooter } from "@/components/page-footer";
import { ProgressTracker } from "@/components/progress-tracker";
import { ProjectionCropCards } from "@/components/projection-crop-cards";
import {
  getCropById,
  type CropId,
} from "@/lib/mockProjectionData";

interface ProjectionsContentProps {
  fieldName: string;
}

export function ProjectionsContent({ fieldName }: ProjectionsContentProps) {
  const [selectedCropId, setSelectedCropId] = useState<CropId>("tomato");
  const cardsRef = useRef<HTMLDivElement>(null);
  const [pointerLeft, setPointerLeft] = useState<number | null>(null);

  const selectedCrop = getCropById(selectedCropId);

  useLayoutEffect(() => {
    const updatePointer = () => {
      const container = cardsRef.current;
      if (!container) return;

      const buttons = container.querySelectorAll<HTMLButtonElement>(
        "[data-crop-card]"
      );
      const activeIndex = ["tomato", "red-onion", "green-pepper"].indexOf(
        selectedCropId
      );
      const activeButton = buttons[activeIndex];
      if (!activeButton) return;

      const containerRect = container.getBoundingClientRect();
      const buttonRect = activeButton.getBoundingClientRect();
      const centerX =
        buttonRect.left - containerRect.left + buttonRect.width / 2;
      setPointerLeft(centerX);
    };

    updatePointer();
    window.addEventListener("resize", updatePointer);
    return () => window.removeEventListener("resize", updatePointer);
  }, [selectedCropId]);

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <AppHeader mapLoaded />
      <ProgressTracker activeStep="projections" />

      <main
        className="mx-auto max-w-[800px] px-6 py-8"
        style={{ paddingBottom: "80px" }}
      >
        <h1
          style={{
            fontSize: "32px",
            fontWeight: 600,
            color: "#1E1E1E",
            margin: "0 0 24px",
            lineHeight: 1.2,
          }}
        >
          Projections for {fieldName}
        </h1>

        <div style={{ position: "relative" }}>
          <ProjectionCropCards
            ref={cardsRef}
            selectedId={selectedCropId}
            onSelect={setSelectedCropId}
          />

          <div
            style={{
              position: "relative",
              height: "16px",
              marginTop: "4px",
            }}
          >
            {pointerLeft !== null && (
              <div
                style={{
                  position: "absolute",
                  left: pointerLeft,
                  transform: "translateX(-50%)",
                  width: 0,
                  height: 0,
                  borderLeft: "10px solid transparent",
                  borderRight: "10px solid transparent",
                  borderBottom: "10px solid #394235",
                  transition: "left 200ms ease",
                }}
              />
            )}
          </div>

          <CropDetailsCard crop={selectedCrop} />
        </div>

        <CropComparisonCharts />
      </main>

      <PageFooter
        left={
          <Link
            href="/fields/new"
            style={{
              display: "flex",
              height: "40px",
              alignItems: "center",
              padding: "0 16px",
              background: "transparent",
              border: "1px solid #E6E6E6",
              borderRadius: "9px",
              fontSize: "15px",
              fontWeight: 600,
              color: "#727272",
              textDecoration: "none",
              fontFamily: "inherit",
            }}
          >
            Back
          </Link>
        }
        right={
          <button
            type="button"
            disabled
            style={{
              height: "40px",
              padding: "0 16px",
              background: "#E6E6E6",
              border: "none",
              borderRadius: "9px",
              fontSize: "15px",
              fontWeight: 600,
              color: "#A3A3A3",
              cursor: "not-allowed",
              fontFamily: "inherit",
            }}
          >
            Continue →
          </button>
        }
      />
    </div>
  );
}
