import { RootShell, rootMeta, rootViewport } from "@/components/layout/RootShell";

export const metadata = rootMeta("en");
export const viewport = rootViewport;

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootShell lang="en">{children}</RootShell>;
}
