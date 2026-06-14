export type CropId = "tomato" | "red-onion" | "green-pepper";

export interface CropDetails {
  expectedYield: string;
  projectedRevenue: string;
  waterUsage: string;
  climateRisk: string;
  diseaseRisk: string;
  marketRisk: string;
}

export interface CropProjection {
  id: CropId;
  name: string;
  image: string;
  color: string;
  suitability: number;
  details: CropDetails;
  expectedYield: number[];
  projectedRevenue: number[];
  waterUsage: number[];
  soilHealth: number[];
}

export const CHART_YEARS = [
  "Year 1",
  "Year 2",
  "Year 3",
  "Year 4",
  "Year 5",
] as const;

export const CROP_PROJECTIONS: CropProjection[] = [
  {
    id: "tomato",
    name: "Tomato",
    image: "/images/crop-tomato.png",
    color: "#1294FF",
    suitability: 94,
    details: {
      expectedYield: "22 tons/hectare",
      projectedRevenue: "High >$500,000",
      waterUsage: "Low",
      climateRisk: "Low",
      diseaseRisk: "Low",
      marketRisk: "Medium",
    },
    expectedYield: [420, 510, 580, 640, 710],
    projectedRevenue: [180000, 245000, 310000, 390000, 480000],
    waterUsage: [8200, 9100, 9800, 10200, 10800],
    soilHealth: [62, 65, 68, 71, 74],
  },
  {
    id: "red-onion",
    name: "Red onions",
    image: "/images/crop-red-onion.png",
    color: "#A744F7",
    suitability: 91,
    details: {
      expectedYield: "18 tons/hectare",
      projectedRevenue: "Medium $320,000",
      waterUsage: "Medium",
      climateRisk: "Low",
      diseaseRisk: "Medium",
      marketRisk: "Low",
    },
    expectedYield: [380, 430, 470, 510, 550],
    projectedRevenue: [140000, 185000, 230000, 275000, 320000],
    waterUsage: [6500, 7000, 7400, 7800, 8100],
    soilHealth: [68, 72, 75, 78, 82],
  },
  {
    id: "green-pepper",
    name: "Green pepper",
    image: "/images/crop-green-pepper.png",
    color: "#07E057",
    suitability: 88,
    details: {
      expectedYield: "15 tons/hectare",
      projectedRevenue: "Medium $260,000",
      waterUsage: "Low",
      climateRisk: "Medium",
      diseaseRisk: "Low",
      marketRisk: "Low",
    },
    expectedYield: [340, 390, 430, 460, 490],
    projectedRevenue: [110000, 150000, 190000, 225000, 260000],
    waterUsage: [5200, 5600, 5900, 6100, 6300],
    soilHealth: [70, 74, 78, 82, 86],
  },
];

export function getCropById(id: CropId) {
  return CROP_PROJECTIONS.find((crop) => crop.id === id)!;
}

export function buildChartRows(
  key: "expectedYield" | "projectedRevenue" | "waterUsage" | "soilHealth"
) {
  return CHART_YEARS.map((year, index) => {
    const row: Record<string, string | number> = { year };
    CROP_PROJECTIONS.forEach((crop) => {
      row[crop.name] = crop[key][index];
    });
    return row;
  });
}
