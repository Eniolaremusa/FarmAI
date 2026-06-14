"use client";

import { useMap } from "react-leaflet";

export function MapZoomControls() {
  const map = useMap();

  return (
    <div className="absolute left-[14px] top-[14px] z-[1000] flex flex-col gap-1">
      {[
        { label: "Zoom in", symbol: "+", delta: 1 },
        { label: "Zoom out", symbol: "−", delta: -1 },
      ].map(({ label, symbol, delta }) => (
        <button
          key={label}
          type="button"
          aria-label={label}
          onClick={() => map.setZoom(map.getZoom() + delta)}
          className="flex h-8 w-8 items-center justify-center rounded-md border border-[#E6E6E6] bg-[rgba(255,255,255,0.95)] text-lg text-[#1A1A1A]"
        >
          {symbol}
        </button>
      ))}
    </div>
  );
}
