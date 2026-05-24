"use client";
import Link from "next/link";
import React from "react";
import { Nav_Items } from "@/lib/constants";
import { usePathname } from "next/navigation";

const NavItems = () => {
  const pathname = usePathname();

  const isActive = (path: string) => {
    if (path === "/") return pathname === "/";
    return pathname.startsWith(path);
  };

  return (
    <ul className="flex flex-col sm:flex-row p-2 gap-3 sm:gap-10 font-medium">
      {Nav_Items.map(({ href, Label }) => (
        <li key={href}>
          <Link
            href={href}
            className={`text-sm hover:text-gray-400 transition-colors ${
              isActive(href) ? "text-indigo-400" : ""
            }` }
          >
            {Label}
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default NavItems;
