import { ProjectionsContent } from "./projections-content";

export default function ProjectionsPage({
  searchParams,
}: {
  searchParams: { field?: string };
}) {
  const fieldName = searchParams.field || "Third Quarter";
  return <ProjectionsContent fieldName={fieldName} />;
}
