import { JobsView, jobsMeta } from "@/views/JobsView";

export const metadata = jobsMeta("es");

export default function Page() {
  return <JobsView lang="es" />;
}
