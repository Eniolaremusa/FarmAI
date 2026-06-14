"use client";

import { Fragment } from "react";
import { ArrowDown, ArrowUp } from "@phosphor-icons/react";

export interface SensorReading {
  label: string;
  value: string;
  status: string;
  trendUp: boolean;
}

const MOCK_READINGS: SensorReading[] = [
  { label: "Soil pH", value: "6.8", status: "Neutral", trendUp: true },
  { label: "Moisture", value: "62%", status: "Adequate", trendUp: false },
  { label: "Temperature", value: "31°C", status: "Warm", trendUp: true },
  { label: "Nitrogen", value: "28 ppm", status: "Normal", trendUp: true },
  { label: "Phosphorus", value: "12 ppm", status: "Low", trendUp: false },
  { label: "Potassium", value: "145 ppm", status: "High", trendUp: true },
];

function MetricDivider({ vertical }: { vertical?: boolean }) {
  return (
    <div
      style={
        vertical
          ? {
              width: "1px",
              alignSelf: "stretch",
              background: "#F2F2F2",
              flexShrink: 0,
            }
          : {
              height: "1px",
              width: "100%",
              background: "#F2F2F2",
              flexShrink: 0,
            }
      }
    />
  );
}

function StatusTag({
  status,
  trendUp,
}: {
  status: string;
  trendUp: boolean;
}) {
  const arrowColor = trendUp ? "#038B36" : "#D82717";

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "4px",
        padding: "4px 8px",
        borderRadius: "999px",
        background: "#F5F5F5",
        fontSize: "13px",
        fontWeight: 500,
        color: "#727272",
        whiteSpace: "nowrap",
      }}
    >
      {trendUp ? (
        <ArrowUp size={12} weight="fill" color={arrowColor} />
      ) : (
        <ArrowDown size={12} weight="fill" color={arrowColor} />
      )}
      {status}
    </span>
  );
}

function MetricCell({ reading }: { reading: SensorReading }) {
  return (
    <div
      style={{
        flex: "1 1 0",
        minWidth: 0,
        display: "flex",
        flexDirection: "column",
        gap: "4px",
        paddingBottom: "12px",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "8px",
        }}
      >
        <span
          style={{
            fontSize: "15px",
            fontWeight: 500,
            color: "#1E1E1E",
          }}
        >
          {reading.value}
        </span>
        <StatusTag status={reading.status} trendUp={reading.trendUp} />
      </div>
      <span
        style={{
          fontSize: "13px",
          fontWeight: 400,
          color: "#727272",
        }}
      >
        {reading.label}
      </span>
    </div>
  );
}

interface SensorConnectedPanelProps {
  sensorCode: string;
  onSwitch?: () => void;
}

export function SensorConnectedPanel({
  sensorCode,
  onSwitch,
}: SensorConnectedPanelProps) {
  const rowOne = MOCK_READINGS.slice(0, 3);
  const rowTwo = MOCK_READINGS.slice(3, 6);

  return (
    <div
      style={{
        width: "calc(100% + 48px)",
        marginLeft: "-24px",
        marginRight: "-24px",
        marginTop: "8px",
        background: "#FAFAFA",
        borderTop: "1px solid #F2F2F2",
        borderLeft: "1px solid #F2F2F2",
        borderRight: "1px solid #F2F2F2",
        borderRadius: "16px",
        paddingTop: "16px",
        boxShadow: "0 0 2px rgba(19,19,21,0.04)",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "16px",
          padding: "0 12px 12px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
          <span
            style={{
              fontSize: "15px",
              fontWeight: 600,
              color: "#1E1E1E",
            }}
          >
            Sensor {sensorCode} is online
          </span>
          <span
            style={{
              fontSize: "13px",
              fontWeight: 400,
              color: "#727272",
            }}
          >
            Last sync: 2 minutes ago
          </span>
        </div>
        <button
          type="button"
          onClick={onSwitch}
          style={{
            flexShrink: 0,
            height: "36px",
            padding: "0 16px",
            background: "#FFFFFF",
            border: "1px solid #E6E6E6",
            borderRadius: "9px",
            fontSize: "15px",
            fontWeight: 600,
            color: "#1E1E1E",
            cursor: "pointer",
            fontFamily: "inherit",
          }}
        >
          Switch Sensor
        </button>
      </div>

      <div
        style={{
          background: "#FFFFFF",
          border: "1px solid #F2F2F2",
          borderRadius: "12px",
          padding: "16px",
          margin: "0 12px 12px",
        }}
      >
        <div style={{ display: "flex", gap: "16px", alignItems: "stretch" }}>
          {rowOne.map((reading, index) => (
            <Fragment key={reading.label}>
              {index > 0 && <MetricDivider vertical />}
              <MetricCell reading={reading} />
            </Fragment>
          ))}
        </div>

        <MetricDivider />

        <div
          style={{
            display: "flex",
            gap: "16px",
            alignItems: "stretch",
            paddingTop: "16px",
          }}
        >
          {rowTwo.map((reading, index) => (
            <Fragment key={reading.label}>
              {index > 0 && <MetricDivider vertical />}
              <MetricCell reading={reading} />
            </Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
