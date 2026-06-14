"use client";

import Image from "next/image";
import { forwardRef } from "react";

import {
  CROP_PROJECTIONS,
  type CropId,
} from "@/lib/mockProjectionData";

const CARD_TRANSITION =
  "background-color 200ms ease, border-color 200ms ease, transform 200ms ease, opacity 200ms ease";

interface ProjectionCropCardsProps {
  selectedId: CropId;
  onSelect: (id: CropId) => void;
}

export const ProjectionCropCards = forwardRef<
  HTMLDivElement,
  ProjectionCropCardsProps
>(function ProjectionCropCards({ selectedId, onSelect }, ref) {
  return (
    <div
      ref={ref}
      className="flex flex-col gap-3 sm:flex-row sm:items-stretch"
      style={{ width: "100%" }}
    >
      {CROP_PROJECTIONS.map((crop) => {
        const isActive = crop.id === selectedId;
        return (
          <button
            key={crop.id}
            type="button"
            data-crop-card
            onClick={() => onSelect(crop.id)}
            style={{
              flex: "1 1 0",
              minWidth: 0,
              padding: "16px",
              borderRadius: "16px",
              border: isActive ? "1px solid #31F779" : "1px solid transparent",
              background: isActive ? "#EEFFF3" : "#F5F5F5",
              cursor: "pointer",
              fontFamily: "inherit",
              textAlign: "left",
              transform: "translateY(0)",
              opacity: 1,
              transition: CARD_TRANSITION,
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  width: "100%",
                  gap: "8px",
                }}
              >
                <span
                  style={{
                    fontSize: "15px",
                    fontWeight: 600,
                    color: "#1E1E1E",
                  }}
                >
                  {crop.name}
                </span>
                <span
                  style={{
                    padding: "4px 8px",
                    background: "#FFFFFF",
                    border: isActive ? "1px solid #F5F5F5" : "none",
                    color: "#038B36",
                    fontSize: "13px",
                    fontWeight: 500,
                    borderRadius: "999px",
                    whiteSpace: "nowrap",
                    flexShrink: 0,
                    transition: CARD_TRANSITION,
                  }}
                >
                  {crop.suitability}%
                </span>
              </div>
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  height: "120px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Image
                  src={crop.image}
                  alt={crop.name}
                  width={120}
                  height={120}
                  style={{
                    height: "120px",
                    width: "auto",
                    maxWidth: "100%",
                    objectFit: "contain",
                  }}
                />
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
});
