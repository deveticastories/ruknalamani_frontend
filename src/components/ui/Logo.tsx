import Image from "next/image";
import Link from "next/link";
import logo from "../../../public/images/logo.png";

/** The PNG has about 18px/12px of empty space around the logo; the negative margins cancel it. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`-mx-[18px] -my-3 block shrink-0 ${className}`}>
      <Image
        src={logo}
        alt="Rukn Al Amani Gen Tr LLC"
        sizes="244px"
        loading="eager"
        className="h-auto w-full"
      />
    </Link>
  );
}
