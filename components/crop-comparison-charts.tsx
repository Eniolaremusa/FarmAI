"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import {
  buildChartRows,
  CROP_PROJECTIONS,
} from "@/lib/mockProjectionData";

const CHARTS = [
  {
    title: "Expected Yield",
    key: "expectedYield" as const,
    unit: "bu/ac",
  },
  {
    title: "Projected Revenue",
    key: "projectedRevenue" as const,
    unit: "USD",
  },
  {
    title: "Water Usage",
    key: "waterUsage" as const,
    unit: "Liters",
  },
  {
    title: "Soil Health",
    key: "soilHealth" as const,
    unit: "Score (0–100)",
  },
];

function formatYAxis(value: number, key: string) {
  if (key === "projectedRevenue") {
    if (value >= 1000) return `$${Math.round(value / 1000)}k`;
    return `$${value}`;
  }
  if (key === "waterUsage") {
    if (value >= 1000) return `${Math.round(value / 1000)}k`;
    return String(value);
  }
  return String(value);
}

function ComparisonChart({
  title,
  dataKey,
  unit,
}: {
  title: string;
  dataKey: "expectedYield" | "projectedRevenue" | "waterUsage" | "soilHealth";
  unit: string;
}) {
  const data = buildChartRows(dataKey);

  return (
    <div
      style={{
        background: "#FFFFFF",
        border: "1px solid #E6E6E6",
        borderRadius: "8px",
        padding: "16px",
        height: "280px",
        boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        transition: "all 250ms ease",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
        }}
      >
        <p
          style={{
            fontSize: "13px",
            fontWeight: 600,
            color: "#1E1E1E",
            margin: 0,
          }}
        >
          {title}
        </p>
        <span
          style={{
            fontSize: "13px",
            fontWeight: 500,
            color: "#727272",
          }}
        >
          {unit}
        </span>
      </div>
      <div style={{ flex: 1, minHeight: 0, minWidth: 0 }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 8, right: 12, left: 4, bottom: 16 }}
          >
            <CartesianGrid stroke="#F5F5F5" vertical={false} />
            <XAxis
              dataKey="year"
              tick={{ fontSize: 11, fill: "#727272" }}
              axisLine={{ stroke: "#E6E6E6" }}
              tickLine={false}
              padding={{ left: 16, right: 16 }}
              dy={8}
            />
            <YAxis
              tick={{ fontSize: 11, fill: "#727272" }}
              axisLine={false}
              tickLine={false}
              width={48}
              tickFormatter={(value) => formatYAxis(value as number, dataKey)}
            />
            <Tooltip
              contentStyle={{
                fontSize: "12px",
                borderRadius: "8px",
                border: "1px solid #E6E6E6",
                transition: "all 250ms ease",
              }}
            />
            {CROP_PROJECTIONS.map((crop) => (
              <Line
                key={crop.id}
                type="monotone"
                dataKey={crop.name}
                stroke={crop.color}
                strokeWidth={2}
                dot={{ r: 3, fill: crop.color, strokeWidth: 0 }}
                activeDot={{ r: 4 }}
                isAnimationActive
                animationDuration={250}
                animationEasing="ease-in-out"
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export function CropComparisonCharts() {
  return (
    <div style={{ marginTop: "32px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "16px",
          marginBottom: "16px",
          flexWrap: "nowrap",
        }}
      >
        <h2
          style={{
            fontSize: "17px",
            fontWeight: 600,
            color: "#1E1E1E",
            margin: 0,
            whiteSpace: "nowrap",
            flexShrink: 0,
          }}
        >
          Crop Comparison
        </h2>

        <div
          style={{
            display: "flex",
            gap: "24px",
            alignItems: "center",
            flexShrink: 0,
          }}
        >
          {CROP_PROJECTIONS.map((crop) => (
            <div
              key={crop.id}
              style={{ display: "flex", alignItems: "center", gap: "8px" }}
            >
              <span
                style={{
                  width: "12px",
                  height: "12px",
                  borderRadius: "2px",
                  background: crop.color,
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontSize: "15px",
                  fontWeight: 500,
                  color: "#727272",
                  whiteSpace: "nowrap",
                }}
              >
                {crop.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {CHARTS.map((chart) => (
          <ComparisonChart
            key={chart.key}
            title={chart.title}
            dataKey={chart.key}
            unit={chart.unit}
          />
        ))}
      </div>
    </div>
  );
}
