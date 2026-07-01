import React from "react";
import Link from "next/link";
import Image from "next/image";



const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <main className="aut-layout">
      <section className="aut-left-section scrollbar-hide-default">
        <Link href="/">
          <Image
            src="/assets/icons/LeapStocks.png"
            alt="LeapStocks Logo"
            width={140}
            height={40}
            className=" aut-logo"
          />
        </Link>

        <div className="pb-6 lg:pb-8 flex-1">{children}</div>
      </section>

      <section className="aut-right-section">
        <div className="z-10 relative lg:mt-4 lg:mb-16">
          <blockquote className="aut-blockquote">
            Signalist turned my trading around. The insights and strategies I
            gained from the platform have been invaluable in navigating the
            stock market with confidence.
          </blockquote>
          <div className="flex items-center justify-between">
            <cite className="aut-testimonial-author">- Sarah Thompson</cite>
            <p className="max-md:text-xs text-gray-500 "> Day Trader</p>
          </div>
          <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map((star) => (
              <Image
                src="/assets/icons/star.svg"
                alt="Star Icon"
                width={20}
                height={10}
                key={star}
                className="w-5 h-5"
              />
            ))}
          </div>
        </div>


        <div className= "flex-1 relative" >
            <Image src="/assets/images/dashboard.png" alt= "Dashboard Preview" width={1440} height={1150} className="aut-dashboard-preview absolute top-0 " />
        </div>
      </section>
    </main>
  );
};

export default layout;
