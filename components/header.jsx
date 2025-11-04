"use client";

import { useStoreUser } from "@/hooks/use-store-user";
import { SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import { Unauthenticated, Authenticated } from "convex/react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import React from "react";
import { BarLoader } from "react-spinners"; 
import { Button } from "./ui/button";
import { LayoutDashboard } from "lucide-react";


const Header = () => {
  const { isLoading, isAuthenticated } = useStoreUser();
  const path = usePathname();

  if (path.includes("/dashboard")) {
    return null; 
  }

  return (
    <header className="fixed top-14 left-1/2 -translate-x-1/2 z-50 w-full flex justify-center px-6">
       <div className="w-full max-w-5xl backdrop-blur-xl bg-[#1b1e32]/60 border border-white/10 rounded-full flex items-center justify-between px-10 py-3 shadow-[0_0_25px_rgba(0,0,0,0.3)]">
        <Link href={isAuthenticated ? "/feed" : "/"} className="flex-shrink-0">
           <Image
             src="/logo.png"
             alt="Creatr Logo"
             width={96}
             height={32}
             className="h-8 sm:h-10 w-auto object-contain"
            /> 
        </Link>


        {path === "/" && (
          <div className="flex flex-grow justify-center items-center space-x-10 *:inline-flex">
            <Link
              href="#features"
              className="text-white font-medium transition-all duration-300 hover:text-purple-300 cursor-pointer"
            >
              Features
            </Link>
            <Link
              href="#testimonials"
              className="text-white font-medium transition-all duration-300 hover:text-purple-300 cursor-pointer"
            >
              Testimonials
            </Link>
          </div>
        )}

        <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
        <Authenticated>
            <Link href="/dashboard">
                <Button variant="outline" className="hidden sm:flex" size="sm">
                    <LayoutDashboard className="h-4 w-4" />
                    <span className="hidden sm:inline ml-2 text-white">Dashboard</span>
                </Button>
            </Link>


            <UserButton />
        </Authenticated>
      <Unauthenticated>
        <SignInButton>
            <Button variant="ghost" size="sm">
                Sign In
            </Button>
        </SignInButton>
        <SignUpButton>
            <Button variant="primary" size="sm" className="whitespace-nowrap">
                Get Started
            </Button>
        </SignUpButton>
      </Unauthenticated>
      </div>
      

      {isLoading && (
        <div className="fixed bottom-0 left-0 w-full z-40 flex justify-center">
            <BarLoader width={"95%"} color="#D8B4FE" />
        </div>
      )}
      </div>
    </header>
  );
}

export default Header
