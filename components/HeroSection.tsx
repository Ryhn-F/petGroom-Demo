"use client";

import React, { useState, useCallback, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sparkles, Heart, Shield, Move } from "lucide-react";
import Image from "next/image";
import pet from "@/public/Kucing.png";

export function HeroSection() {
  const [containerSize, setContainerSize] = useState(700);
  const [isResizing, setIsResizing] = useState(false);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    setIsResizing(true);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isResizing) return;

      // Calculate new size based on mouse movement
      const newSize = Math.max(
        200,
        Math.min(600, e.movementX + containerSize + e.movementY)
      );
      setContainerSize((prev) => {
        const delta = (e.movementX + e.movementY) / 2;
        return Math.max(200, Math.min(600, prev + delta));
      });
    };

    const handleMouseUp = () => {
      setIsResizing(false);
    };

    if (isResizing) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
    }

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isResizing, containerSize]);

  return (
    <section
      id="home"
      className="relative min-h-screen gradient-hero pt-20 overflow-hidden"
    >
      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-green-200 rounded-full opacity-50 blob-shape" />
      <div
        className="absolute top-40 right-20 w-32 h-32 bg-yellow-200 rounded-full opacity-40 blob-shape"
        style={{ animationDelay: "2s" }}
      />
      <div
        className="absolute bottom-20 left-1/4 w-24 h-24 bg-green-300 rounded-full opacity-30 blob-shape"
        style={{ animationDelay: "4s" }}
      />

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-5rem)] py-12">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium">
              <Sparkles className="w-4 h-4" />
              <span>#1 Grooming Service</span>
            </div>

            {/* Heading */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Sayangi Hewan Anda dengan{" "}
              <span className="text-gradient">Grooming Terbaik</span>
            </h1>

            {/* Description */}
            <p className="text-lg md:text-xl text-gray-600 max-w-lg leading-relaxed">
              Pet GroomKu hadir untuk memberikan perawatan profesional dan penuh
              kasih sayang untuk anjing dan kucing kesayangan Anda.
            </p>

            {/* Feature Highlights */}
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 text-gray-700">
                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                  <Shield className="w-4 h-4 text-green-600" />
                </div>
                <span className="text-sm font-medium">Aman & Bersih</span>
              </div>
              <div className="flex items-center gap-2 text-gray-700">
                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                  <Heart className="w-4 h-4 text-green-600" />
                </div>
                <span className="text-sm font-medium">Penuh Kasih</span>
              </div>
              <div className="flex items-center gap-2 text-gray-700">
                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-green-600" />
                </div>
                <span className="text-sm font-medium">Profesional</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <Link href="/reservasi">
                <Button size="xl">Reservasi Grooming</Button>
              </Link>
              <a href="#pricing">
                <Button variant="outline" size="xl">
                  Lihat Harga
                </Button>
              </a>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 pt-4">
              <div>
                <p className="text-3xl font-bold text-green-600">500+</p>
                <p className="text-sm text-gray-500">Happy Pets</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-green-600">10+</p>
                <p className="text-sm text-gray-500">Tahun Pengalaman</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-green-600">98%</p>
                <p className="text-sm text-gray-500">Kepuasan</p>
              </div>
            </div>
          </div>

          {/* Right Content - Pet Image */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative">
              {/* Background Circle */}
              <div className="absolute inset-0 bg-gradient-to-br from-green-300 to-green-500 rounded-full scale-110 opacity-20 blur-3xl" />

              {/* Main Image Container */}
              <div className="relative w-72 h-72 md:w-96 md:h-96 lg:w-[450px] lg:h-[450px] rounded-full bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center overflow-hidden ">
                <Image src={pet} alt="Pet" height={400} />
              </div>

              {/* Floating Cards */}
              <div
                className="absolute -top-4 -left-4 bg-white rounded-2xl p-4 shadow-xl shadow-green-500/10 float-animation"
                style={{ animationDelay: "0.5s" }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <Heart className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">
                      Grooming
                    </p>
                    <p className="text-xs text-gray-500">Profesional</p>
                  </div>
                </div>
              </div>

              <div
                className="absolute -bottom-4 -right-4 bg-white rounded-2xl p-4 shadow-xl shadow-green-500/10 float-animation"
                style={{ animationDelay: "1s" }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center text-xl">
                    ⭐
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">
                      Rating 4.9
                    </p>
                    <p className="text-xs text-gray-500">500+ Reviews</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
