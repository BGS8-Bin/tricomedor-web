import { JobsView, jobsMeta } from "@/views/JobsView";

export const metadata = jobsMeta("en");

export default function Page() {
  return <JobsView lang="en" />;
}
