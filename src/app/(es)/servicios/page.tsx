import { ServicesView, servicesMeta } from "@/views/ServicesView";

export const metadata = servicesMeta("es");

export default function Page() {
  return <ServicesView lang="es" />;
}
