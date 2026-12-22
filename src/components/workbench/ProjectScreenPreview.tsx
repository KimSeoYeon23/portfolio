import Image from "next/image";

export function ProjectScreenPreview({
  title,
  imageSrc,
  imageFit = "cover",
  sizes = "(max-width: 768px) 100vw, 680px",
}: {
  title: string;
  imageSrc: string;
  imageFit?: "cover" | "contain";
  sizes?: string;
}) {
  const isContain = imageFit === "contain";
  return (
    <div
      className={`relative aspect-[16/10] w-full overflow-hidden select-none ${
        isContain ? "bg-[#f5f6f8]" : "bg-[var(--wb-elevated)]"
      }`}
    >
      <Image
        src={imageSrc}
        alt={title}
        fill
        sizes={sizes}
        className={
          isContain ? "object-contain p-1.5" : "object-cover object-top"
        }
      />
    </div>
  );
}
