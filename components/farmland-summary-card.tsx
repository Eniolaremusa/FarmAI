"use client";

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        width: "100%",
      }}
    >
      <span
        style={{
          fontSize: "13px",
          fontWeight: 500,
          color: "#727272",
        }}
      >
        {label}
      </span>
      <span
        style={{
          fontSize: "13px",
          fontWeight: 600,
          color: "#1A1A1A",
        }}
      >
        {value}
      </span>
    </div>
  );
}

export function FarmlandSummaryCard() {
  return (
    <div
      className="pointer-events-none absolute bottom-4 right-4 z-[1000] w-[280px] overflow-hidden rounded-xl border border-[#F2F2F2] bg-[#F5F5F5]"
      style={{ boxShadow: "0 0 2px rgba(19,19,21,0.04)" }}
    >
      <div className="border-b border-t border-[#E6E6E6] bg-white p-4">
        <p className="text-[13px] font-medium uppercase tracking-[0.13px] text-[#727272]">
          Farmland summary
        </p>
      </div>

      <div className="flex gap-6 px-4 py-4">
        <div className="flex-1">
          <p className="text-xl font-semibold tracking-[-0.2px] text-[#1A1A1A]">
            192.6
          </p>
          <p className="text-[15px] font-medium tracking-[-0.3px] text-[#727272]">
            Acres
          </p>
        </div>
        <div className="flex-1">
          <p className="text-xl font-semibold tracking-[-0.2px] text-[#1A1A1A]">
            4
          </p>
          <p className="text-[15px] font-medium tracking-[-0.3px] text-[#727272]">
            Fields
          </p>
        </div>
      </div>

      <div
        className="border-t border-[#E6E6E6] bg-white p-4"
        style={{ display: "flex", flexDirection: "column", gap: "12px" }}
      >
        <SummaryRow label="FSA farm no." value="#4821" />
        <SummaryRow label="County" value="Story, Iowa" />
        <SummaryRow label="Operation" value="Row crops" />
        <SummaryRow label="Ownership" value="Owned" />
        <SummaryRow label="Boundary src" value="USDA CLU" />
        <SummaryRow label="Soil survey" value="SSURGO" />
      </div>
    </div>
  );
}
