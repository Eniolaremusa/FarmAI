"use client";

import { MapContainer, Polygon, TileLayer, Tooltip } from "react-leaflet";
import "leaflet/dist/leaflet.css";

import { FarmlandSummaryCard } from "@/components/farmland-summary-card";
import { MapZoomControls } from "@/components/map-zoom-controls";
import { FIELDS, type FieldId } from "@/lib/field-data";

export interface FarmMapProps {
  selectable?: boolean;
  selectedFieldId?: FieldId | null;
  fieldNames?: Partial<Record<FieldId, string>>;
  onFieldSelect?: (fieldId: FieldId) => void;
  showSummaryCard?: boolean;
  height?: number;
  className?: string;
}

export default function FarmMap({
  selectable = false,
  selectedFieldId = null,
  fieldNames = {},
  onFieldSelect,
  showSummaryCard = false,
  height = 600,
  className = "",
}: FarmMapProps) {
  return (
    <div
      className={`relative w-full overflow-hidden ${className}`}
      style={{
        position: "relative",
        zIndex: 1,
        height: `${height}px`,
        maxHeight: `${height}px`,
        borderRadius: className.includes("rounded") ? undefined : "12px",
      }}
    >
      <MapContainer
        center={[42.0, -93.6]}
        zoom={13}
        minZoom={11}
        maxZoom={18}
        scrollWheelZoom
        zoomControl={false}
        className="h-full w-full"
        style={{ height: `${height}px`, width: "100%" }}
      >
        <TileLayer
          url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
          attribution="Esri"
        />
        <MapZoomControls />
        {FIELDS.map((field) => {
          const isSelected = selectedFieldId === field.id;
          const displayName = fieldNames[field.id]?.trim() || field.defaultName;

          return (
            <Polygon
              key={field.id}
              positions={field.positions}
              pathOptions={{
                color: "#62DE0F",
                weight: 2,
                dashArray: isSelected ? undefined : "6 6",
                fillColor: "#62DE0F",
                fillOpacity: isSelected ? 0.3 : 0.15,
              }}
              eventHandlers={
                selectable
                  ? { click: () => onFieldSelect?.(field.id) }
                  : undefined
              }
            >
              <Tooltip
                permanent
                direction="center"
                className="field-tooltip"
                key={`${field.id}-${displayName}`}
              >
                {`${field.label} · ${field.acres} ac`}
                {selectable && isSelected ? ` · ${displayName}` : ""}
              </Tooltip>
            </Polygon>
          );
        })}
      </MapContainer>
      {showSummaryCard && <FarmlandSummaryCard />}
    </div>
  );
}
