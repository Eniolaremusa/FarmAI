"use client";

import { CLIMATE_DATA, type FieldData } from "@/lib/field-data";

interface FieldSummaryCardProps {
  field: FieldData | null;
  fieldName: string;
  onFieldNameChange: (name: string) => void;
}

function DataRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-2 text-[13px]">
      <span className="font-medium tracking-[-0.26px] text-[#BBCAB4]">
        {label}
      </span>
      <span className="font-semibold tracking-[-0.13px] text-white">
        {value}
      </span>
    </div>
  );
}

export function FieldSummaryCard({
  field,
  fieldName,
  onFieldNameChange,
}: FieldSummaryCardProps) {
  if (!field) {
    return (
      <div
        className="flex shrink-0 flex-col overflow-hidden rounded-xl"
        style={{
          width: "240px",
          height: "400px",
          background: "#394235",
        }}
      >
        <div
          className="border-b p-4"
          style={{ borderColor: "#515C4D" }}
        >
          <p className="text-[13px] font-medium uppercase tracking-[0.13px] text-[#BBCAB4]">
            Field summary
          </p>
        </div>
        <div className="flex flex-1 items-center justify-center px-4 pb-6">
          <p className="text-center text-[13px] font-medium tracking-[-0.26px] text-[#A0A99C]">
            Select a field on the map.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className="flex shrink-0 flex-col overflow-hidden rounded-2xl"
      style={{
        width: "240px",
        height: "400px",
        background: "#394235",
      }}
    >
      <div className="p-4">
        <p className="text-[13px] font-medium uppercase tracking-[0.13px] text-[#A0A99C]">
          Field summary
        </p>
      </div>

      <div className="flex flex-1 flex-col gap-3 overflow-y-auto px-4 pb-4">
        <input
          type="text"
          value={fieldName}
          onChange={(e) => onFieldNameChange(e.target.value)}
          placeholder={field.defaultName}
          className="w-full border-none bg-transparent text-xl font-semibold tracking-[-0.2px] text-white outline-none placeholder:text-white/50"
        />

        <div className="flex flex-wrap gap-2">
          <span
            className="rounded-full px-2 py-1 text-[13px] font-medium tracking-[-0.26px] text-white"
            style={{ background: "#5C6856" }}
          >
            Story Co., Iowa
          </span>
          <span
            className="rounded-full px-2 py-1 text-[13px] font-semibold tracking-[-0.13px] text-white"
            style={{ background: "#5C6856" }}
          >
            {field.acres} Acres
          </span>
        </div>

        <div
          className="flex flex-col gap-3 rounded-xl p-3"
          style={{ background: "#5C6856" }}
        >
          <p className="text-xs font-medium uppercase tracking-[0.12px] text-[#BBCAB4]">
            SSURGO soil data
          </p>
          <DataRow label="Soil type" value={field.ssurgo.soilType} />
          <DataRow label="Slope class" value={field.ssurgo.slope} />
          <DataRow label="Drainage" value={field.ssurgo.drainage} />

          <div className="h-px bg-white/10" />

          <p className="text-xs font-medium uppercase tracking-[0.12px] text-[#BBCAB4]">
            Climate data
          </p>
          <DataRow label="Avg rainfall" value={CLIMATE_DATA.rainfall} />
          <DataRow label="Growing days" value={CLIMATE_DATA.growingDays} />
          <DataRow label="Frost free" value={CLIMATE_DATA.frostFree} />
        </div>
      </div>
    </div>
  );
}
