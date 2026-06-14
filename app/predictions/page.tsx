import { redirect } from "next/navigation";

export default function CropPredictionsPage({
  searchParams,
}: {
  searchParams: { field?: string };
}) {
  const query = searchParams.field
    ? `?field=${encodeURIComponent(searchParams.field)}`
    : "";
  redirect(`/projections${query}`);
}
