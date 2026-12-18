import { HomeView } from "@/views/HomeView";
import { alternates } from "@/i18n/routes";

export const metadata = { alternates: alternates("home") };

export default function Page() {
  return <HomeView lang="en" />;
}
