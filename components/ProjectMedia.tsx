import Image from "next/image";

type ProjectMediaProps = {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
};

export function ProjectMedia({
  src,
  alt,
  priority = false,
  className = "",
}: ProjectMediaProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-[2rem] bg-surface-soft md:rounded-[2.5rem] ${className}`}
    >
      <div className="relative aspect-[16/10] w-full md:aspect-[21/10]">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, 80rem"
          className="object-cover"
          priority={priority}
        />
      </div>
    </div>
  );
}
