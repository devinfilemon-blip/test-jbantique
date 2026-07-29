import Image from "next/image";
import Link from "next/link";

export default function Logo({
  compact = false,
  footer = false,
  className = "",
}: {
  compact?: boolean;
  footer?: boolean;
  className?: string;
}) {
  const sizeClass = footer
    ? "h-16 w-auto sm:h-20 md:h-24 max-w-full object-contain object-left"
    : compact
      ? "h-11 w-auto sm:h-14 md:h-16 lg:h-[4.5rem] max-w-full object-contain object-left"
      : "h-12 w-auto sm:h-16 md:h-20 max-w-full object-contain object-left";

  return (
    <Link href="/" className={`flex items-center shrink-0 overflow-hidden ${className}`}>
      <Image
        src="/categories/logo.png"
        alt="JB Antique Banknotes & Coins"
        width={280}
        height={280}
        priority={!footer}
        className={sizeClass}
      />
    </Link>
  );
}
