import type { SwatchKey } from "@/data/product-detail";

const swatchClass: Record<SwatchKey, string> = {
  plum: "bg-swatch-plum",
  black: "bg-swatch-black",
  nude: "bg-swatch-nude border border-border-subtle",
  white: "bg-swatch-white border border-border-subtle",
};

type ColorDotProps = {
  swatch: SwatchKey;
  className?: string;
};

export function ColorDot({ swatch, className = "" }: ColorDotProps) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block size-4 shrink-0 rounded-full ${swatchClass[swatch]} ${className}`}
    />
  );
}