import Link from "next/link";
import Image from "next/image";
import { useMenuStore } from "@/store/menu.store";

export const Logo = () => {
  const { isExpanded, isMobileOpen, isHovered, setIsHovered } = useMenuStore();
  return (
    <Link href="/">
      {isExpanded || isHovered || isMobileOpen ? (
        <>
          <Image
            className="dark:hidden"
            src="/images/logo/logo.svg"
            alt="Logo"
            width={150}
            height={40}
          />
          <Image
            className="hidden dark:block"
            src="/images/logo/logo-dark.svg"
            alt="Logo"
            width={150}
            height={40}
          />
        </>
      ) : (
        <Image
          src="/images/logo/logo-icon.svg"
          alt="Logo"
          width={32}
          height={32}
        />
      )}
    </Link>
  );
};
