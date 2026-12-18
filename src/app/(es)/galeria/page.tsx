import { GalleryView, galleryMeta } from "@/views/GalleryView";

export const metadata = galleryMeta("es");

export default function Page() {
  return <GalleryView lang="es" />;
}
