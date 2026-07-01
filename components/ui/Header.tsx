import React from "react";
import Image from "next/image";
import Link from "next/link";
import NavItems from "@/components/ui/NavItems";
import UserDropdown from "./UserDropdown";

const Header = () => {
  return (
    <header className="sticky top-0  z-50 backdrop-blur-lg border-b border-gray   bg-black/20  ">
      <div className=" container header-wrapper">
        <Link href="/">
          <Image
            src="/assets/icons/LeapStocks.png"
            alt="LeapStocks Logo"
            width={140}
            height={40}
            className=" cursor-pointer bg-black rounded-3xl px-2 py-1 "
          />
        </Link>
        <nav className=" hidden sm:block text-black">
          <NavItems/>
        </nav>
        <UserDropdown/>
      </div>
    </header>
  );
};

export default Header;
