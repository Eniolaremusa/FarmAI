"use client";

import type { CropProjection } from "@/lib/mockProjectionData";

interface CropDetailsCardProps {
  crop: CropProjection;
}

const METRICS: {
  key: keyof CropProjection["details"];
  label: string;
}[] = [
  { key: "expectedYield", label: "Expected yield" },
  { key: "projectedRevenue", label: "Projected revenue" },
  { key: "waterUsage", label: "Water usage" },
  { key: "climateRisk", label: "Climate risk" },
  { key: "diseaseRisk", label: "Disease risk" },
  { key: "marketRisk", label: "Market risk" },
];

const CONTENT_TRANSITION =
  "transform 200ms ease, opacity 200ms ease";

export function CropDetailsCard({ crop }: CropDetailsCardProps) {
  const rows = [METRICS.slice(0, 3), METRICS.slice(3, 6)];

  return (
    <div
      style={{
        background: "#394235",
        borderRadius: "16px",
        padding: "16px",
        width: "100%",
      }}
    >
      <div
        key={crop.id}
        style={{
          animation: "cropDetailsFade 200ms ease forwards",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            marginBottom: "12px",
          }}
        >
          <h2
            style={{
              fontSize: "20px",
              fontWeight: 600,
              color: "#FFFFFF",
              margin: 0,
              transform: "translateY(0)",
              opacity: 1,
              transition: CONTENT_TRANSITION,
            }}
          >
            {crop.name}
          </h2>
          <span
            style={{
              padding: "4px 8px",
              background: "#5C6856",
              borderRadius: "999px",
              fontSize: "13px",
              fontWeight: 500,
              color: "#FFFFFF",
              whiteSpace: "nowrap",
              transform: "translateY(0)",
              opacity: 1,
              transition: CONTENT_TRANSITION,
            }}
          >
            Sustainability {crop.suitability}%
          </span>
        </div>

        <div
          style={{
            background: "#5C6856",
            borderRadius: "12px",
            padding: "12px",
          }}
        >
          <div
            style={{ display: "flex", flexDirection: "column", gap: "16px" }}
          >
            {rows.map((row, rowIndex) => (
              <div
                key={rowIndex}
                className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6"
              >
                {row.map(({ key, label }) => (
                  <div
                    key={key}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "4px",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "15px",
                        fontWeight: 600,
                        color: "#FFFFFF",
                        transform: "translateY(0)",
                        opacity: 1,
                        transition: CONTENT_TRANSITION,
                      }}
                    >
                      {crop.details[key]}
                    </span>
                    <span
                      style={{
                        fontSize: "13px",
                        fontWeight: 500,
                        color: "#BBCAB4",
                      }}
                    >
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
