import Image from "next/image";

export type GalleryImage = {
  src: string;
  alt: string;
};

export function ProductGallery({
  images,
  title,
}: {
  images: GalleryImage[];
  title: string;
}) {
  const activeImage = images[0];

  return (
    <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-gold/20 bg-stone-100 shadow-md">
      {activeImage ? (
        <Image
          src={activeImage.src}
          alt={activeImage.alt || title}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />
      ) : null}
    </div>
  );
}
