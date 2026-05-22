"use client";
import Link from "next/link";
import React from "react";
import {
  Home as HomeIcon,
  User,
  Briefcase,
  Code2,
  Mail,
  ArrowUp,
} from "lucide-react";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Journey from "@/components/sections/Journey";
import ExecutePipe from "@/components/sections/ExecutePipe";
import BeyondTheCode from "@/components/sections/BeyondTheCode";
import Footer from "@/components/sections/Footer";

const navigation = [
  { name: "Home", href: "#home", icon: <HomeIcon className="w-5 h-5" /> },
  { name: "About", href: "#about", icon: <User className="w-5 h-5" /> },
  { name: "Experience", href: "#experience", icon: <Briefcase className="w-5 h-5" /> },
  { name: "Projects", href: "/projects", icon: <Code2 className="w-5 h-5" /> },
  { name: "Contact", href: "/contact", icon: <Mail className="w-5 h-5" /> },
];

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

export default function Home() {
  const [showBackToTop, setShowBackToTop] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="flex flex-col items-center w-screen overflow-x-clip bg-gradient-to-tl from-black via-zinc-600/20 to-black scroll-smooth">

      {/* --- NAVIGATION --- */}
      <nav className="fixed top-0 left-0 right-0 z-50 animate-fade-in border-b border-white/5 md:border-none bg-black/50 md:bg-transparent backdrop-blur-md md:backdrop-blur-none transition-all duration-300">
        <div className="flex items-center justify-center py-4 md:py-8 px-4 md:px-0">
          <ul className="flex items-center gap-4 md:gap-8 list-none">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group relative flex items-center justify-center"
                onClick={(e) => {
                  if (item.href.startsWith("#")) {
                    e.preventDefault();
                    const element = document.querySelector(item.href);
                    element?.scrollIntoView({ behavior: "smooth" });
                  }
                }}
              >
                <span className="md:hidden p-2.5 rounded-full bg-zinc-800/50 text-zinc-400 group-hover:text-white group-hover:bg-zinc-700 transition-all border border-transparent group-hover:border-zinc-600
                  group-focus-visible:text-white group-focus-visible:bg-zinc-700 group-focus-visible:border-zinc-600 group-focus-visible:outline-none group-focus-visible:ring-2 group-focus-visible:ring-zinc-400">
                  {item.icon}
                </span>
                <span className="hidden md:block text-sm font-medium duration-500 text-zinc-500 hover:text-zinc-200
                  group-focus-visible:text-zinc-200 group-focus-visible:outline-none group-focus-visible:underline group-focus-visible:underline-offset-4">
                  {item.name}
                </span>
              </Link>
            ))}
          </ul>
        </div>
      </nav>

      <Hero />

      <About />

      <Journey />

      <ExecutePipe />

      <BeyondTheCode />

      <Footer />

      {/* Back to Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 p-3 rounded-full bg-zinc-800/80 border border-zinc-700 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-700 hover:border-zinc-600 transition-all duration-500 shadow-lg backdrop-blur-sm z-50
          focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black focus-visible:outline-none
          ${showBackToTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}
        aria-label="Scroll back to top of page"
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </div>
  );
}