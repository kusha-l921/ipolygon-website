import Image from "next/image";

/** Official iPolygon logo files, downloaded from ipolygon.co. */
export function Logo({
  tone,
  className = "",
  decorative = false,
}: {
  tone: "black" | "white";
  className?: string;
  decorative?: boolean;
}) {
  return (
    <Image
      src={`/images/ipolygon-logo-${tone}.png`}
      alt={decorative ? "" : "iPolygon"}
      width={1017}
      height={254}
      sizes="180px"
      loading="eager"
      className={`w-auto ${className}`}
    />
  );
}
