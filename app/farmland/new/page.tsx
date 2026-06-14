"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useState } from "react";
import {
  CaretDown,
  House,
  MapPin,
  Tag as TagIcon,
  Target,
} from "@phosphor-icons/react";

import { AddressAutocomplete } from "@/components/address-autocomplete";
import { AppHeader } from "@/components/app-header";
import { PageFooter } from "@/components/page-footer";
import { ProgressTracker } from "@/components/progress-tracker";
import { Tag } from "@/components/ui/tag";

const FarmMap = dynamic(() => import("@/components/farm-map"), { ssr: false });

const FARM_TYPES = [
  "Row crops",
  "Specialty crops",
  "Mixed farming",
  "Livestock/pasture",
];

const OWNERSHIP_OPTIONS = ["Self owned", "Short term lease", "Long term lease"];

const GOAL_OPTIONS = [
  "Maximize yield",
  "Cut water use",
  "Improve soil health",
  "Reduce disease risk",
];

const COUNTIES = [
  "Story",
  "Polk",
  "Linn",
  "Scott",
  "Johnson",
  "Black Hawk",
  "Woodbury",
  "Dubuque",
];

const STATES = [
  "Iowa",
  "Illinois",
  "Indiana",
  "Kansas",
  "Minnesota",
  "Nebraska",
  "Ohio",
  "Wisconsin",
];

function MetadataRow({
  icon: IconComponent,
  label,
  children,
}: {
  icon: typeof MapPin;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex w-full items-center gap-6">
      <div className="flex w-[120px] shrink-0 items-center gap-2">
        <IconComponent size={20} weight="fill" color="#038B36" />
        <span className="whitespace-nowrap text-[17px] font-semibold leading-[1.4] tracking-[-0.17px] text-[#1A1A1A]">
          {label}
        </span>
      </div>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}

function CluField({
  error,
  children,
}: {
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-w-0 flex-1">
      <div
        className={`flex h-10 items-center rounded-xl border bg-white px-3 shadow-[0px_0px_1px_rgba(0,0,0,0.05)] ${
          error ? "border-[#E53935]" : "border-[#F5F5F5]"
        }`}
      >
        {children}
      </div>
      {error && (
        <p className="mt-1 text-xs font-normal text-[#E53935]">{error}</p>
      )}
    </div>
  );
}

export default function SetupNewFarmlandPage() {
  const [farmName, setFarmName] = useState("");
  const [address, setAddress] = useState("");
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [selectedOwnership, setSelectedOwnership] = useState<string | null>(
    null
  );
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
  const [farmNumber, setFarmNumber] = useState("");
  const [selectedCounty, setSelectedCounty] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [mapLoaded, setMapLoaded] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const canFindFarm =
    farmNumber.trim() !== "" &&
    selectedCounty !== "" &&
    selectedState !== "";

  const handleFindFarm = () => {
    console.log("[debug] Find My Farm clicked", {
      farmNumber,
      selectedCounty,
      selectedState,
    });
    const errors: Record<string, string> = {};
    if (!farmNumber.trim()) errors.farmNumber = "This field is required";
    if (!selectedCounty) errors.county = "This field is required";
    if (!selectedState) errors.state = "This field is required";

    if (Object.keys(errors).length > 0) {
      console.log("[debug] Find My Farm validation errors", errors);
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});
    setMapLoaded(true);
    console.log("[debug] Find My Farm success — mapLoaded set true");
  };

  return (
    <div className="min-h-screen bg-white">
      <AppHeader mapLoaded={mapLoaded} />
      <ProgressTracker activeStep="farmland" />

      <main
        className="mx-auto flex max-w-[800px] flex-col gap-6 px-6 py-8"
        style={{ paddingBottom: mapLoaded ? "80px" : "32px" }}
      >
        <section>
          <input
            type="text"
            value={farmName}
            onChange={(e) => {
              console.log("[debug] farm name onChange", e.target.value);
              setFarmName(e.target.value);
            }}
            placeholder="Name your farmland"
            style={{
              color: farmName.length > 0 ? "#1A1A1A" : "#A3A3A3",
              fontSize: "32px",
              fontWeight: 600,
              border: "none",
              outline: "none",
              width: "100%",
              background: "transparent",
              fontFamily: "inherit",
            }}
          />
          <div className="mt-6 h-px w-full bg-[#F5F5F5]" />
        </section>

        <section className="flex flex-col gap-5">
          <MetadataRow icon={MapPin} label="Address">
            <AddressAutocomplete value={address} onChange={setAddress} />
          </MetadataRow>

          <MetadataRow icon={TagIcon} label="Type">
            <div
              style={{
                display: "flex",
                flexWrap: "nowrap",
                gap: "8px",
                alignItems: "center",
              }}
            >
              {FARM_TYPES.map((type) => (
                <Tag
                  key={type}
                  label={type}
                  selected={selectedType === type}
                  onClick={() => {
                    console.log("[debug] type tag onClick", type);
                    setSelectedType(selectedType === type ? null : type);
                  }}
                />
              ))}
            </div>
          </MetadataRow>

          <MetadataRow icon={House} label="Ownership">
            <div
              style={{
                display: "flex",
                flexWrap: "nowrap",
                gap: "8px",
                alignItems: "center",
              }}
            >
              {OWNERSHIP_OPTIONS.map((option) => (
                <Tag
                  key={option}
                  label={option}
                  selected={selectedOwnership === option}
                  onClick={() => {
                    console.log("[debug] ownership tag onClick", option);
                    setSelectedOwnership(
                      selectedOwnership === option ? null : option
                    );
                  }}
                />
              ))}
            </div>
          </MetadataRow>

          <MetadataRow icon={Target} label="Goal">
            <div
              style={{
                display: "flex",
                flexWrap: "nowrap",
                gap: "8px",
                alignItems: "center",
              }}
            >
              {GOAL_OPTIONS.map((goal) => (
                <Tag
                  key={goal}
                  label={goal}
                  selected={selectedGoals.includes(goal)}
                  onClick={() => {
                    console.log("[debug] goal tag onClick", goal);
                    setSelectedGoals((prev) =>
                      prev.includes(goal)
                        ? prev.filter((g) => g !== goal)
                        : [...prev, goal]
                    );
                  }}
                />
              ))}
            </div>
          </MetadataRow>
        </section>

        <div className="h-px w-full bg-[#F5F5F5]" />

        <section className="flex flex-col gap-1">
          <h2 className="text-[17px] font-semibold leading-[1.4] tracking-[-0.34px] text-[#1A1A1A]">
            Farm boundary
          </h2>
          <p className="text-[15px] font-normal leading-[1.6] tracking-[-0.3px] text-[#727272]">
            The USDA CLU provides you with satellite imagery to help visualize
            your farmland, enabling you to create distinct fields based on
            accurate data. To access this valuable resource, we require your
            farm number, county, and state to ensure precise mapping.
          </p>
        </section>

        <section className="flex flex-col gap-4">
          <div className="w-full rounded-2xl border border-[#F2F2F2] border-b-0 bg-[#FAFAFA] pt-4 shadow-[0px_0px_2px_rgba(19,19,21,0.04)]">
            <div className="px-3">
              <div className="inline-flex rounded-xl bg-[#394235] p-1">
                <span className="rounded-lg px-3 py-1 text-[15px] font-semibold leading-[1.4] tracking-[-0.13px] text-white">
                  USDA CLU DATA
                </span>
              </div>
            </div>

            <div className="mx-3 mb-3 mt-4 rounded-xl border border-[#F2F2F2] bg-white px-3 py-4">
              <div className="flex items-end gap-3">
                <CluField error={fieldErrors.farmNumber}>
                  <input
                    type="number"
                    value={farmNumber}
                    onChange={(e) => setFarmNumber(e.target.value)}
                    placeholder="Farm number"
                    className={`w-full bg-transparent text-[15px] font-normal tracking-[-0.15px] outline-none placeholder:text-[#727272] ${
                      farmNumber ? "text-[#1A1A1A]" : "text-[#727272]"
                    }`}
                  />
                </CluField>

                <CluField error={fieldErrors.county}>
                  <div className="flex w-full items-center justify-between">
                    <select
                      value={selectedCounty}
                      onChange={(e) => {
                        console.log("[debug] county onChange", e.target.value);
                        setSelectedCounty(e.target.value);
                      }}
                      className={`w-full appearance-none bg-transparent text-[15px] font-normal tracking-[-0.15px] outline-none ${
                        selectedCounty
                          ? "text-[#1A1A1A]"
                          : "empty text-[#727272]"
                      }`}
                    >
                      <option value="">Select county</option>
                      {COUNTIES.map((county) => (
                        <option key={county} value={county}>
                          {county}
                        </option>
                      ))}
                    </select>
                    <CaretDown size={20} weight="fill" color="#727272" />
                  </div>
                </CluField>

                <CluField error={fieldErrors.state}>
                  <div className="flex w-full items-center justify-between">
                    <select
                      value={selectedState}
                      onChange={(e) => {
                        console.log("[debug] state onChange", e.target.value);
                        setSelectedState(e.target.value);
                      }}
                      className={`w-full appearance-none bg-transparent text-[15px] font-normal tracking-[-0.15px] outline-none ${
                        selectedState
                          ? "text-[#1A1A1A]"
                          : "empty text-[#727272]"
                      }`}
                    >
                      <option value="">Select state</option>
                      {STATES.map((state) => (
                        <option key={state} value={state}>
                          {state}
                        </option>
                      ))}
                    </select>
                    <CaretDown size={20} weight="fill" color="#727272" />
                  </div>
                </CluField>

                <button
                  type="button"
                  onClick={handleFindFarm}
                  style={{
                    flexShrink: 0,
                    height: "40px",
                    padding: "0 16px",
                    background: canFindFarm ? "#038B36" : "#E6E6E6",
                    color: canFindFarm ? "#FFFFFF" : "#A3A3A3",
                    border: "none",
                    borderRadius: "8px",
                    fontSize: "14px",
                    fontWeight: 500,
                    cursor: canFindFarm ? "pointer" : "not-allowed",
                    fontFamily: "inherit",
                    transition: "all 250ms ease",
                    whiteSpace: "nowrap",
                  }}
                >
                  Find my farm →
                </button>
              </div>
            </div>
          </div>

          {mapLoaded && (
            <div
              style={{
                marginTop: "20px",
                animation: "fadeIn 0.3s ease",
              }}
            >
              <FarmMap showSummaryCard height={600} className="rounded-xl" />
            </div>
          )}
        </section>
      </main>

      {mapLoaded && (
        <PageFooter
          left={
            <button
              type="button"
              style={{
                height: "40px",
                padding: "0 16px",
                background: "transparent",
                border: "1px solid #E6E6E6",
                borderRadius: "9px",
                fontSize: "15px",
                fontWeight: 600,
                color: "#727272",
                cursor: "pointer",
                fontFamily: "inherit",
              }}
            >
              Save draft
            </button>
          }
          right={
            <Link
              href="/fields/new"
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
              Continue to field setup →
            </Link>
          }
        />
      )}
    </div>
  );
}
