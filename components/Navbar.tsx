"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X, PawPrint } from "lucide-react";
import { Button } from "@/components/ui/button";
import Logo from "@/public/Logo.png";
import Image from "next/image";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#pricing", label: "Harga" },
  { href: "#contact", label: "Kontak" },
];

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-green-100">
      <div className="container-custom">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <Image src={Logo} width={30} alt="Logo" />

            <span className="text-xl font-bold text-gray-900">
              Pet <span className="text-green-600">GroomKu</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-gray-600 hover:text-green-600 font-medium transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-green-500 after:transition-all hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Link href="/reservasi">
              <Button size="default">Reservasi Grooming</Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-gray-600 hover:text-green-600 transition-colors"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-green-100">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-gray-600 hover:text-green-600 font-medium py-2 transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <Link href="/reservasi" onClick={() => setIsMenuOpen(false)}>
                <Button className="w-full mt-2">Reservasi Grooming</Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
