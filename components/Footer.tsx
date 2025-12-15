"use client";

import React from "react";
import Link from "next/link";
import {
  PawPrint,
  MapPin,
  Phone,
  Mail,
  Instagram,
  Facebook,
  Twitter,
} from "lucide-react";

const socialLinks = [
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Twitter, href: "#", label: "Twitter" },
];

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Harga", href: "#pricing" },
  { label: "Reservasi", href: "/reservasi" },
];

const locations = [
  { city: "Jakarta", address: "Jl. Sudirman No. 123" },
  { city: "Tangerang", address: "Jl. BSD Raya No. 45" },
  { city: "Bekasi", address: "Jl. Ahmad Yani No. 78" },
];

export function Footer() {
  return (
    <footer id="contact" className="bg-gray-900 text-white">
      {/* Main Footer */}
      <div className="container-custom py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center">
                <PawPrint className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">
                Pet <span className="text-green-400">GroomKu</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Layanan grooming hewan peliharaan profesional dengan penuh kasih
              sayang. Kami hadir untuk membuat hewan kesayangan Anda tampil
              bersih dan sehat.
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-green-600 transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-6">Menu</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-green-400 transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h3 className="font-semibold text-lg mb-6">Lokasi</h3>
            <ul className="space-y-4">
              {locations.map((location) => (
                <li key={location.city} className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-white font-medium text-sm">
                      {location.city}
                    </p>
                    <p className="text-gray-400 text-sm">{location.address}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-lg mb-6">Kontak</h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-green-400" />
                <a
                  href="tel:+6281234567800"
                  className="text-gray-400 hover:text-green-400 transition-colors text-sm"
                >
                  +62 812-3456-7800
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-green-400" />
                <a
                  href="mailto:hello@petgroomku.com"
                  className="text-gray-400 hover:text-green-400 transition-colors text-sm"
                >
                  hello@petgroomku.com
                </a>
              </li>
            </ul>

            {/* Operating Hours */}
            <div className="mt-6 p-4 bg-gray-800 rounded-xl">
              <p className="text-sm font-medium text-white mb-2">
                Jam Operasional
              </p>
              <p className="text-gray-400 text-sm">
                Senin - Sabtu: 09:00 - 18:00
              </p>
              <p className="text-gray-400 text-sm">Minggu: 10:00 - 15:00</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container-custom py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Pet GroomKu. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a
              href="#"
              className="text-gray-400 hover:text-green-400 transition-colors text-sm"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-green-400 transition-colors text-sm"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
