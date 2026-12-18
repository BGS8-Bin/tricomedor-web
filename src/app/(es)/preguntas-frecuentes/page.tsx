import { FaqView, faqMeta } from "@/views/FaqView";

export const metadata = faqMeta("es");

export default function Page() {
  return <FaqView lang="es" />;
}
