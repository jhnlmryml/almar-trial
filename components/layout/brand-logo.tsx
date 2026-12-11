import Image from "next/image";

type BrandLogoProps = {
  tone?: "ink" | "white";
  className?: string;
};

export function BrandLogo({
  tone = "ink",
  className = "",
}: BrandLogoProps) {
  const isWhite = tone === "white";

  return (
    <Image
      src={isWhite ? "/brand/cs-septic-logo-white.png" : "/brand/cs-septic-logo-ink.png"}
      alt="CS Septic & Services"
      width={720}
      height={isWhite ? 358 : 359}
      sizes={isWhite ? "176px" : "(max-width: 359px) 88px, (max-width: 639px) 112px, 132px"}
      className={`h-auto w-full object-contain ${className}`}
    />
  );
}
