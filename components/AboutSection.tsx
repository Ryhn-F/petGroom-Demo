"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { CheckCircle, Award, Users, Clock } from "lucide-react";
import Image from "next/image";
import pets from "@/public/dogs-cats.png";

const features = [
  {
    icon: Award,
    title: "Profesional Grooming",
    description: "Tim kami terlatih dan bersertifikat dalam perawatan hewan",
  },
  {
    icon: CheckCircle,
    title: "Aman & Bersih",
    description: "Menggunakan produk berkualitas dan peralatan steril",
  },
  {
    icon: Users,
    title: "Berpengalaman",
    description: "Lebih dari 10 tahun melayani ribuan hewan peliharaan",
  },
  {
    icon: Clock,
    title: "Tepat Waktu",
    description: "Layanan cepat tanpa mengorbankan kualitas",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-28 bg-white">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Image */}
          <div className="relative order-2 lg:order-1">
            <div className="relative">
              {/* Main Image Container */}
              <div className="relative w-full aspect-square max-w-md mx-auto lg:mx-0 rounded-3xl bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center overflow-hidden shadow-2xl shadow-green-500/10">
                <Image src={pets} alt="Pet" height={400} />
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-yellow-400 rounded-2xl rotate-12 opacity-80 hidden lg:block" />
              <div className="absolute -bottom-6 -left-6 w-20 h-20 bg-green-400 rounded-full opacity-60 hidden lg:block" />

              {/* Experience Badge */}
              <div className="absolute bottom-8 right-0 lg:right-8 bg-white rounded-2xl p-6 border border-gray-200 shadow-xl shadow-green-500/10">
                <p className="text-4xl font-bold text-green-600">10+</p>
                <p className="text-sm text-gray-600">
                  Tahun
                  <br />
                  Pengalaman
                </p>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div className="space-y-8 order-1 lg:order-2">
            {/* Section Label */}
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium">
              <span>Tentang Kami</span>
            </div>

            {/* Heading */}
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
              Kami Mencintai Hewan Seperti{" "}
              <span className="text-gradient">Keluarga Sendiri</span>
            </h2>

            {/* Description */}
            <p className="text-lg text-gray-600 leading-relaxed">
              Pet GroomKu didirikan dengan satu misi: memberikan perawatan
              terbaik untuk hewan peliharaan Anda. Kami percaya bahwa setiap
              hewan layak mendapatkan perawatan dengan penuh kasih sayang dan
              profesionalisme tinggi.
            </p>

            {/* Features Grid */}
            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex gap-4 p-4 rounded-2xl  border border-gray-200 shadow-lg shadow-green-500/20 transition-colors"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-green-500/20">
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <a href="#pricing">
              <Button size="lg">Lihat Layanan Kami</Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
