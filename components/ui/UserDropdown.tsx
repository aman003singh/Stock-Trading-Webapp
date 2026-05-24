"use client";
import React from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";
import NavItems from "@/components/ui/NavItems";
// import {signOut} from "@/lib/actions/auth.actions";

const UserDropdown = () => {
  const router = useRouter();

  const handleSignOut = async () => {
    router.push("/sign-in");
  };

  const user = { name: "Aman Singh", email: "amanvolt003@gmail.com" };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="flex items-center gap-3 text-gray-4">
          <Avatar className="h-8 w-8">
            <AvatarImage src="https://aman003singh.github.io/portfolio/aman.webp" />
            <AvatarFallback className="bg-indigo-600 text-white text-xs ">
              {user.name[0]}
            </AvatarFallback>
          </Avatar>

          <div className="hidden md:flex flex-col items-start">
            <span className="font-medium text-sm text-gray-300 font-sans">
              {user.name}
            </span>
          </div>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        className="
  flex-col relative 
  items-center gap-13 w-auto p-4
  backdrop-blur-xs bg-black/30 
  rounded-lg border border-gray-800 
"
      >
        <DropdownMenuGroup>
          <div className="flex relative items-center gap-3 py-2">
            <Avatar className="h-8 w-8">
              <AvatarImage src="https://aman003singh.github.io/portfolio/aman.webp" />
            </Avatar>
            <div className="flex-col w-auto ">
              <span className="flex flex-col text-sm font-medium text-gray-300">
                {user.name}
              </span>
              <span className="flex flex-col text-sm  text-gray-500">
                {user.email}
              </span>
            </div>
          </div>
        </DropdownMenuGroup>

        <DropdownMenuSeparator className="hidden sm:block bg-gray-600" />

        <nav className="sm:hidden ">
          <NavItems />
        </nav>

        <DropdownMenuSeparator />

        <DropdownMenuItem>Profile</DropdownMenuItem>
        <DropdownMenuItem>Settings</DropdownMenuItem>
        <DropdownMenuItem>FAQs</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={handleSignOut}
          className="text-gray-100 text-md font-medium focus:bg-transparent focus:text-yellow-500 transition-colors cursor-pointer "
        >
          <LogOut className=" h-auto w-auto sm:block text-red-800  " />

          <span className="text-red-800  ">Log Out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default UserDropdown;
