"use client";
import Link from "next/link";
import React from "react";
import { NAV_ITEMS } from "@/lib/constants";
import { usePathname } from "next/navigation";

const NavItems = () => {
  const pathname = usePathname();

  const isActive = (path: string) => {
    if (path === "/") return pathname === "/";
    return pathname.startsWith(path);
  };

  return (
    <ul className="flex flex-col sm:flex-row p-2 gap-3 sm:gap-20 font-normal">
      {NAV_ITEMS.map(({ href, label }) => (
        <li key={href}>
          <Link
            href={href}
            className={`text-sm hover:text-gray-600 transition-colors ${
              isActive(href) ? "text-black font-semibold " : " text-white "
            }` }
          >
            {label}
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default NavItems;
