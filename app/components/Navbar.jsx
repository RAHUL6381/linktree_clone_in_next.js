"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { useEffect, useState, useRef } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const showNavbar = ["/", "/generate"].includes(pathname);
  const [show, setShow] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // ignore small scroll (prevents flicker)
      if (Math.abs(currentScrollY - lastScrollY.current) < 10) return;

      if (currentScrollY > lastScrollY.current) {
        setShow(false); // scroll down
      } else {
        setShow(true); // scroll up
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>{showNavbar &&    
    <nav
      className={`fixed top-0 left-0 w-full z-50 
        transition-transform duration-300
      ${show ? "translate-y-0" : "-translate-y-full"}`}
    >
      <div className="flex justify-center mt-4">
        <div className="bg-white/90 backdrop-blur-md shadow-md flex justify-between items-center w-[90vw] px-7 py-4 rounded-full">
          {/* Logo */}
          <Link href={"/"}>
            <img
              src="https://cdn.prod.website-files.com/666255f7f2126f4e8cec6f8f/66634daccb34e6d65a41c76d_download.svg"
              alt="logo"
              className="h-5"
            />
          </Link>

          {/* Menu */}
          <ul className="hidden md:flex gap-7 text-black ">
            <li>Products</li>
            <li>Templates</li>
            <li>Marketplace</li>
            <li>Learn</li>
            <li>Pricing</li>
          </ul>

          {/* Buttons */}
          <div className="flex items-center gap-2">
            <button className="bg-gray-200 px-4 py-2 rounded-md">Log in</button>
            <button className="bg-green-950 text-white px-5 py-2 rounded-full">
              Sign up
            </button>
          </div>
        </div>
      </div>
    </nav>}
    </>
  );
}
