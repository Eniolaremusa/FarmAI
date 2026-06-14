import type { LatLngExpression } from "leaflet";

export type FieldId = "A" | "B" | "C" | "D";

export interface FieldData {
  id: FieldId;
  label: string;
  defaultName: string;
  acres: string;
  positions: LatLngExpression[];
  ssurgo: {
    soilType: string;
    slope: string;
    drainage: string;
  };
}

export const FIELDS: FieldData[] = [
  {
    id: "A",
    label: "Field A",
    defaultName: "NW Quarter",
    acres: "48.2",
    positions: [
      [42.005, -93.625],
      [42.005, -93.61],
      [41.997, -93.61],
      [41.997, -93.625],
    ],
    ssurgo: {
      soilType: "Clarion loam",
      slope: "0–2% level",
      drainage: "Well drained",
    },
  },
  {
    id: "B",
    label: "Field B",
    defaultName: "NE Quarter",
    acres: "62.7",
    positions: [
      [42.005, -93.608],
      [42.005, -93.59],
      [41.997, -93.59],
      [41.997, -93.608],
    ],
    ssurgo: {
      soilType: "Nicollet clay loam",
      slope: "1–3% sloping",
      drainage: "Somewhat poor",
    },
  },
  {
    id: "C",
    label: "Field C",
    defaultName: "SW Quarter",
    acres: "31.4",
    positions: [
      [41.995, -93.625],
      [41.995, -93.612],
      [41.988, -93.612],
      [41.988, -93.625],
    ],
    ssurgo: {
      soilType: "Webster clay loam",
      slope: "0–1% level",
      drainage: "Poorly drained",
    },
  },
  {
    id: "D",
    label: "Field D",
    defaultName: "SE Quarter",
    acres: "50.3",
    positions: [
      [41.995, -93.61],
      [41.995, -93.59],
      [41.988, -93.59],
      [41.988, -93.61],
    ],
    ssurgo: {
      soilType: "Canisteo loam",
      slope: "0–1% level",
      drainage: "Poorly drained",
    },
  },
];

export const CLIMATE_DATA = {
  rainfall: "34 in/yr",
  growingDays: "165 days",
  frostFree: "Apr 22 – Oct 12",
};

export function getFieldById(id: FieldId) {
  return FIELDS.find((f) => f.id === id);
}
