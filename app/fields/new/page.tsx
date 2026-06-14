"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useCallback, useState } from "react";
import { CaretDown, X } from "@phosphor-icons/react";

import { AppHeader } from "@/components/app-header";
import { FieldSummaryCard } from "@/components/field-summary-card";
import { MajorSectionDivider } from "@/components/major-section-divider";
import { PageFooter } from "@/components/page-footer";
import { ProgressTracker } from "@/components/progress-tracker";
import { SensorConnectedPanel } from "@/components/sensor-connected-panel";
import { SensorIllustration } from "@/components/sensor-illustration";
import { Tag } from "@/components/ui/tag";
import { getFieldById, type FieldId } from "@/lib/field-data";

const FarmMap = dynamic(() => import("@/components/farm-map"), { ssr: false });

const FARMED_OPTIONS = [
  "Yes, existing farmland",
  "No, new land",
  "Not sure",
] as const;

const CROP_OPTIONS = [
  "Corn",
  "Soybean",
  "Winter wheat",
  "Oats",
  "Alfalfa",
  "Sorghum",
  "Cotton",
  "Sunflower",
  "Canola",
  "Potato",
  "Tomato",
  "Other",
];

const PRODUCTION_YEARS = [
  "Less than 5 years",
  "5–10 years",
  "10–20 years",
  "More than 20 years",
  "Unknown",
];

const WATER_SOURCES = ["Rainfed", "Drip", "Sprinkler", "Pivot", "Flood"];

const SOIL_ISSUES = [
  "None known",
  "Low pH / acidic",
  "High pH / alkaline",
  "Compaction",
  "Poor drainage",
  "Erosion prone",
  "Salinity",
  "Nutrient deficiency",
  "Multiple issues",
];

const TILLAGE_OPTIONS = ["Conventional", "Reduced", "No till", "Unknown"];

const rowStyle = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "12px 0",
  gap: "16px",
  minHeight: "44px",
} as const;

const labelStyle = {
  fontSize: "13px",
  fontWeight: 500,
  color: "#1A1A1A",
  whiteSpace: "nowrap" as const,
  flexShrink: 0,
};

const sectionHeaderStyle = {
  fontSize: "13px",
  fontWeight: 400,
  color: "#727272",
  letterSpacing: "0.08em",
  textTransform: "uppercase" as const,
  marginBottom: "8px",
};

function SectionHeader({ children }: { children: string }) {
  return <p style={sectionHeaderStyle}>{children}</p>;
}

function DetailRow({
  label,
  optional,
  children,
}: {
  label: string;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div style={rowStyle}>
      <p style={labelStyle}>
        {label}
        {optional && (
          <span style={{ color: "#A3A3A3", fontWeight: 400 }}> (optional)</span>
        )}
      </p>
      <div style={{ flexShrink: 0, marginLeft: "auto" }}>{children}</div>
    </div>
  );
}

function CompactSelect({
  value,
  onChange,
  placeholder,
  options,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  options: string[];
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        height: "36px",
        minWidth: "200px",
        padding: "0 12px",
        border: "1px solid #E6E6E6",
        borderRadius: "20px",
        background: "#FFFFFF",
        flexShrink: 0,
      }}
    >
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{
          width: "100%",
          appearance: "none",
          border: "none",
          outline: "none",
          background: "transparent",
          fontSize: "13px",
          fontFamily: "inherit",
          color: value ? "#1A1A1A" : "#A3A3A3",
          cursor: "pointer",
        }}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <CaretDown size={16} weight="fill" color="#727272" />
    </div>
  );
}

export default function AddFirstFieldPage() {
  const [selectedFieldId, setSelectedFieldId] = useState<FieldId | null>(null);
  const [fieldNames, setFieldNames] = useState<Partial<Record<FieldId, string>>>(
    {}
  );
  const [farmedBefore, setFarmedBefore] = useState<string | null>(null);
  const [lastSeasonCrop, setLastSeasonCrop] = useState("");
  const [previousSeasonCrop, setPreviousSeasonCrop] = useState("");
  const [productionYears, setProductionYears] = useState("");
  const [waterSource, setWaterSource] = useState<string | null>(null);
  const [soilIssue, setSoilIssue] = useState("");
  const [tillage, setTillage] = useState<string | null>(null);
  const [expectedYield, setExpectedYield] = useState("");
  const [connectedSensorCode, setConnectedSensorCode] = useState<string | null>(
    null
  );
  const [sensorModalOpen, setSensorModalOpen] = useState(false);
  const [sensorCode, setSensorCode] = useState("");
  const [showToast, setShowToast] = useState(false);
  const [toastFading, setToastFading] = useState(false);

  const selectedField = selectedFieldId
    ? getFieldById(selectedFieldId) ?? null
    : null;
  const currentFieldName =
    selectedFieldId && fieldNames[selectedFieldId] !== undefined
      ? fieldNames[selectedFieldId]!
      : selectedField?.defaultName ?? "";

  const canContinue = Boolean(selectedFieldId && farmedBefore);
  const showExistingFarmlandQuestions =
    farmedBefore === "Yes, existing farmland";

  const handleFieldSelect = useCallback((fieldId: FieldId) => {
    setSelectedFieldId(fieldId);
    setFieldNames((prev) => {
      if (prev[fieldId] !== undefined) return prev;
      const field = getFieldById(fieldId);
      return field ? { ...prev, [fieldId]: field.defaultName } : prev;
    });
  }, []);

  const handleFieldNameChange = useCallback(
    (name: string) => {
      if (!selectedFieldId) return;
      setFieldNames((prev) => ({ ...prev, [selectedFieldId]: name }));
    },
    [selectedFieldId]
  );

  const handleAddSensor = () => {
    if (!sensorCode.trim()) return;
    setConnectedSensorCode(sensorCode.trim());
    setSensorModalOpen(false);
    setSensorCode("");
    setShowToast(true);
    setToastFading(false);
    setTimeout(() => setToastFading(true), 2700);
    setTimeout(() => {
      setShowToast(false);
      setToastFading(false);
    }, 3000);
  };

  const tagRow = (gap: string) => ({
    display: "flex",
    flexWrap: "nowrap" as const,
    gap,
    alignItems: "center" as const,
    flexShrink: 0,
  });

  return (
    <div className="min-h-screen bg-white">
      <AppHeader mapLoaded />
      <ProgressTracker activeStep="field" />

      <main
        className="mx-auto max-w-[800px] px-6 py-8"
        style={{ paddingBottom: "80px" }}
      >
        <div
          style={{
            display: "flex",
            gap: "16px",
            alignItems: "flex-start",
            marginBottom: "24px",
          }}
        >
          <div style={{ flex: 1, minWidth: 0 }}>
            <FarmMap
              selectable
              selectedFieldId={selectedFieldId}
              fieldNames={fieldNames}
              onFieldSelect={handleFieldSelect}
              height={400}
              className="rounded-xl"
            />
          </div>
          <FieldSummaryCard
            field={selectedField}
            fieldName={currentFieldName}
            onFieldNameChange={handleFieldNameChange}
          />
        </div>

        <div
          style={{
            maxWidth: "800px",
            marginTop: "16px",
            borderRadius: "16px",
            border: "1px solid #E6E6E6",
            background: "#FFFFFF",
            padding: "24px",
          }}
        >
          <SectionHeader>Field details</SectionHeader>

          {selectedFieldId && (
            <>
              <DetailRow label="Field name">
                <input
                  type="text"
                  value={currentFieldName}
                  onChange={(e) => handleFieldNameChange(e.target.value)}
                  placeholder={selectedField?.defaultName ?? "Field name"}
                  style={{
                    border: "none",
                    borderBottom: "1px solid transparent",
                    outline: "none",
                    background: "transparent",
                    fontSize: "13px",
                    fontWeight: 600,
                    color: "#1A1A1A",
                    textAlign: "right",
                    fontFamily: "inherit",
                    minWidth: "160px",
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderBottomColor = "#038B36";
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderBottomColor = "transparent";
                  }}
                />
              </DetailRow>
            </>
          )}

          <DetailRow label="Have you farmed this field before?">
            <div style={tagRow("8px")}>
              {FARMED_OPTIONS.map((option) => (
                <Tag
                  key={option}
                  label={option}
                  size="compact"
                  selected={farmedBefore === option}
                  onClick={() => setFarmedBefore(option)}
                />
              ))}
            </div>
          </DetailRow>

          <div
            style={{
              overflow: "hidden",
              maxHeight: showExistingFarmlandQuestions ? "200px" : "0",
              transition: "max-height 0.3s ease-in-out",
            }}
          >
            <DetailRow label="What was planted last season?">
              <CompactSelect
                value={lastSeasonCrop}
                onChange={setLastSeasonCrop}
                placeholder="Select a crop"
                options={CROP_OPTIONS}
              />
            </DetailRow>
            <DetailRow label="What was planted the season before that?" optional>
              <CompactSelect
                value={previousSeasonCrop}
                onChange={setPreviousSeasonCrop}
                placeholder="Select a crop"
                options={CROP_OPTIONS}
              />
            </DetailRow>
            <DetailRow label="How long has this land been in production?">
              <CompactSelect
                value={productionYears}
                onChange={setProductionYears}
                placeholder="Select duration"
                options={PRODUCTION_YEARS}
              />
            </DetailRow>
          </div>

          <div style={{ margin: "16px 0" }}>
            <MajorSectionDivider />
          </div>

          <SectionHeader>Field conditions</SectionHeader>

            <DetailRow label="What is the primary water source?">
              <div style={tagRow("6px")}>
                {WATER_SOURCES.map((source) => (
                  <Tag
                    key={source}
                    label={source}
                    size="compactTight"
                    selected={waterSource === source}
                    onClick={() =>
                      setWaterSource(waterSource === source ? null : source)
                    }
                  />
                ))}
              </div>
            </DetailRow>

            <DetailRow label="Any known soil issues?">
              <CompactSelect
                value={soilIssue}
                onChange={setSoilIssue}
                placeholder="Select an issue"
                options={SOIL_ISSUES}
              />
            </DetailRow>

            <DetailRow label="Tillage practice">
              <div style={tagRow("6px")}>
                {TILLAGE_OPTIONS.map((option) => (
                  <Tag
                    key={option}
                    label={option}
                    size="compactTight"
                    selected={tillage === option}
                    onClick={() => setTillage(option)}
                  />
                ))}
              </div>
            </DetailRow>

            <DetailRow label="Expected yield">
              <div
                style={{
                  position: "relative",
                  display: "inline-flex",
                  alignItems: "center",
                  flexShrink: 0,
                }}
              >
                <input
                  type="number"
                  value={expectedYield}
                  onChange={(e) => setExpectedYield(e.target.value)}
                  placeholder="0"
                  style={{
                    height: "36px",
                    width: "140px",
                    border: "1px solid #E6E6E6",
                    borderRadius: "20px",
                    padding: "0 48px 0 16px",
                    fontSize: "13px",
                    color: "#1A1A1A",
                    outline: "none",
                    fontFamily: "inherit",
                    boxSizing: "border-box",
                  }}
                />
                <span
                  style={{
                    position: "absolute",
                    right: "14px",
                    color: "#A3A3A3",
                    fontSize: "13px",
                    pointerEvents: "none",
                  }}
                >
                  bu/ac
                </span>
              </div>
            </DetailRow>

          <div style={{ margin: "16px 0" }}>
            <MajorSectionDivider />
          </div>

          <SectionHeader>Sensor assignment</SectionHeader>

            {connectedSensorCode ? (
              <SensorConnectedPanel
                sensorCode={connectedSensorCode}
                onSwitch={() => {
                  setConnectedSensorCode(null);
                  setSensorModalOpen(true);
                }}
              />
            ) : (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  padding: "32px 0",
                }}
              >
                <SensorIllustration />
                <p
                  style={{
                    marginTop: "16px",
                    fontSize: "15px",
                    fontWeight: 600,
                    color: "#1A1A1A",
                    textAlign: "center",
                  }}
                >
                  No sensor connected
                </p>
                <p
                  style={{
                    marginTop: "8px",
                    marginBottom: "20px",
                    fontSize: "15px",
                    fontWeight: 400,
                    color: "#727272",
                    textAlign: "center",
                    maxWidth: "482px",
                  }}
                >
                  Link a soil sensor to this field. It streams pH, moisture, and
                  nutrient readings every 4 hours, boosting recommendation
                  confidence. You can link a sensor later.
                </p>
                <button
                  type="button"
                  onClick={() => setSensorModalOpen(true)}
                  style={{
                    height: "40px",
                    padding: "0 24px",
                    background: "#FFFFFF",
                    border: "1px solid #E6E6E6",
                    borderRadius: "20px",
                    color: "#1A1A1A",
                    fontSize: "14px",
                    fontWeight: 500,
                    cursor: "pointer",
                    fontFamily: "inherit",
                    boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow =
                      "0 2px 8px rgba(0,0,0,0.12)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow =
                      "0 1px 4px rgba(0,0,0,0.08)";
                  }}
                >
                  Add sensor
                </button>
              </div>
            )}
        </div>
      </main>

      <PageFooter
        left={
          <Link
            href="/farmland/new"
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
          canContinue ? (
            <Link
              href={`/projections?field=${encodeURIComponent(currentFieldName)}`}
              style={{
                display: "flex",
                height: "40px",
                alignItems: "center",
                padding: "0 16px",
                background: "#038B36",
                borderRadius: "9px",
                fontSize: "15px",
                fontWeight: 600,
                color: "#FFFFFF",
                textDecoration: "none",
                fontFamily: "inherit",
              }}
            >
              View land projections →
            </Link>
          ) : (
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
              View land projections →
            </button>
          )
        }
      />

      {sensorModalOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9000,
            background: "rgba(0,0,0,0.4)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "16px",
          }}
        >
          <div
            style={{
              position: "relative",
              width: "400px",
              maxWidth: "100%",
              background: "#FFFFFF",
              borderRadius: "16px",
              padding: "32px",
            }}
          >
            <button
              type="button"
              aria-label="Close"
              onClick={() => setSensorModalOpen(false)}
              style={{
                position: "absolute",
                top: "16px",
                right: "16px",
                border: "none",
                background: "none",
                cursor: "pointer",
                padding: 0,
              }}
            >
              <X size={20} weight="bold" color="#727272" />
            </button>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
              }}
            >
              <SensorIllustration />
              <h3
                style={{
                  marginTop: "16px",
                  fontSize: "17px",
                  fontWeight: 600,
                  color: "#1A1A1A",
                }}
              >
                Enter sensor code
              </h3>
              <p
                style={{
                  margin: "8px 0 20px",
                  fontSize: "15px",
                  fontWeight: 400,
                  color: "#727272",
                }}
              >
                Your sensor streams pH, moisture, and nutrient readings every
                four hours, boosting recommendation accuracy.
              </p>
              <input
                type="text"
                value={sensorCode}
                onChange={(e) => setSensorCode(e.target.value.toUpperCase())}
                placeholder="Sensor code"
                style={{
                  width: "100%",
                  height: "44px",
                  border: "1px solid #E6E6E6",
                  borderRadius: "20px",
                  fontSize: "15px",
                  textAlign: "center",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "#1A1A1A",
                  outline: "none",
                  fontFamily: "inherit",
                  boxSizing: "border-box",
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = "#038B36";
                  e.currentTarget.style.boxShadow =
                    "0 0 0 3px rgba(3,139,54,0.10)";
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = "#E6E6E6";
                  e.currentTarget.style.boxShadow = "none";
                }}
              />
              <button
                type="button"
                disabled={!sensorCode.trim()}
                onClick={handleAddSensor}
                style={{
                  width: "100%",
                  height: "44px",
                  marginTop: "12px",
                  borderRadius: "20px",
                  border: "none",
                  fontSize: "14px",
                  fontWeight: 500,
                  fontFamily: "inherit",
                  cursor: sensorCode.trim() ? "pointer" : "not-allowed",
                  background: sensorCode.trim() ? "#038B36" : "#E6E6E6",
                  color: sensorCode.trim() ? "#FFFFFF" : "#A3A3A3",
                }}
              >
                Add sensor
              </button>
            </div>
          </div>
        </div>
      )}

      {showToast && (
        <div
          style={{
            position: "fixed",
            bottom: "90px",
            left: "50%",
            transform: "translateX(-50%)",
            background: "#038B36",
            color: "#FFFFFF",
            borderRadius: "8px",
            padding: "12px 20px",
            fontSize: "14px",
            fontWeight: 500,
            zIndex: 9100,
            opacity: toastFading ? 0 : 1,
            transition: "opacity 0.3s ease",
          }}
        >
          ✓ Sensor connected successfully
        </div>
      )}
    </div>
  );
}
