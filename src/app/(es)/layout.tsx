import { RootShell, rootMeta, rootViewport } from "@/components/layout/RootShell";

export const metadata = rootMeta("es");
export const viewport = rootViewport;

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootShell lang="es">{children}</RootShell>;
}
