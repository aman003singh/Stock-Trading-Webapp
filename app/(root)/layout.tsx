import Header from "@/components/ui/Header";
import React from "react";
import { Toaster } from "sonner";
import { Button } from "@/components/ui/button";

const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <main className="min-h-screen text-gray-400 bg-gray-200 ">
    
      <Header/>

      <div className="container py-10">{children}

        <Toaster/>
      </div>
    </main>
  );
};

export default layout;
