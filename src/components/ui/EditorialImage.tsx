"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { usePrefersStill } from "@/hooks/usePrefersStill";
import { pictureAlts, pictures, type PictureName } from "@/lib/media";

/** Picture that fills its parent. With `drift`, it moves slightly slower than the page. */
export function EditorialImage({
  name,
  sizes,
  alt = pictureAlts[name] ?? "",
  drift = false,
  preload = false,
  className = "",
}: {
  name: PictureName;
  sizes: string;
  alt?: string;
  drift?: boolean;
  preload?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const still = usePrefersStill();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const transform = useTransform(
    scrollYProgress,
    (p) => `translate3d(0, ${still || !drift ? 0 : (p - 0.5) * 9}%, 0) scale(${drift ? 1.1 : 1})`,
  );

  return (
    <div ref={ref} data-picture={name} className="absolute inset-0 overflow-hidden bg-navy-deep">
      <motion.div style={{ transform }} className="absolute inset-0">
        <Image
          src={pictures[name]}
          alt={alt}
          fill
          sizes={sizes}
          quality={90}
          preload={preload}
          className={`object-cover ${className}`}
        />
      </motion.div>
    </div>
  );
}
