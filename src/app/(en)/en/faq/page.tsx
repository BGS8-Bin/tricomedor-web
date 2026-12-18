import { FaqView, faqMeta } from "@/views/FaqView";

export const metadata = faqMeta("en");

export default function Page() {
  return <FaqView lang="en" />;
}
