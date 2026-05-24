import React from "react";
import Image from "next/image";
import Link from "next/link";
import NavItems from "@/components/ui/NavItems";
import UserDropdown from "./UserDropdown";

const Header = () => {
  return (
    <header className="sticky top-0 bg-transparent z-50 backdrop-blur-lg border-b border-gray">
      <div className=" container header-wrapper">
        <Link href="/">
          <Image
            src="/assets/icons/logo.svg"
            alt="LeapStocks Logo"
            height={8}
            width={32}
            className="h-8 w-auto cursor-pointer"
          />
        </Link>
        <nav className="hidden sm:block">
          <NavItems />
        </nav>
        <UserDropdown />
      </div>
    </header>
  );
};

export default Header;
