"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, Sparkles, Crown, Star } from "lucide-react";

const pricingPlans = [
  {
    id: "basic",
    name: "Basic Plan",
    price: "Rp 75.000",
    description: "Perawatan dasar untuk hewan peliharaan Anda",
    icon: Star,
    features: ["Mandi bersih & segar", "Potong kuku", "Membersihkan telinga"],
    popular: false,
    badge: null,
    buttonVariant: "outline" as const,
  },
  {
    id: "silver",
    name: "Silver Plan",
    price: "Rp 125.000",
    description: "Paket lengkap dengan perawatan ekstra",
    icon: Sparkles,
    features: [
      "Semua layanan Basic",
      "Blow dry profesional",
      "Parfum khusus hewan",
      "Sisir bulu halus",
    ],
    popular: true,
    badge: "Paling Populer",
    buttonVariant: "default" as const,
  },
  {
    id: "gold",
    name: "Gold Plan",
    price: "Rp 200.000",
    description: "Perawatan premium dengan hasil maksimal",
    icon: Crown,
    features: [
      "Semua layanan Silver",
      "Styling bulu kreatif",
      "Treatment anti kutu",
      "Vitamin coat premium",
      "Massage relaksasi",
    ],
    popular: false,
    badge: "Best Value",
    buttonVariant: "secondary" as const,
  },
];

export function PricingSection() {
  return (
    <section
      id="pricing"
      className="py-20 md:py-28 bg-gradient-to-b from-white to-green-50"
    >
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <span>Harga & Paket</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Pilih Paket <span className="text-gradient">Grooming</span> Terbaik
          </h2>
          <p className="text-lg text-gray-600">
            Kami menyediakan berbagai pilihan paket grooming yang dapat
            disesuaikan dengan kebutuhan hewan peliharaan Anda
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {pricingPlans.map((plan) => (
            <Card
              key={plan.id}
              className={`relative flex flex-col ${
                plan.popular
                  ? "border-2 border-green-500 shadow-xl shadow-green-500/20 scale-105"
                  : ""
              }`}
            >
              {/* Badge */}
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge variant={plan.popular ? "popular" : "best"}>
                    {plan.badge}
                  </Badge>
                </div>
              )}

              <CardHeader className="text-center pb-2">
                {/* Icon */}
                <div
                  className={`w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center ${
                    plan.id === "gold"
                      ? "bg-gradient-to-br from-yellow-400 to-yellow-500"
                      : plan.popular
                      ? "bg-gradient-to-br from-green-400 to-green-600"
                      : "bg-gradient-to-br from-gray-100 to-gray-200"
                  }`}
                >
                  <plan.icon
                    className={`w-8 h-8 ${
                      plan.id === "gold" || plan.popular
                        ? "text-white"
                        : "text-gray-600"
                    }`}
                  />
                </div>

                <CardTitle className="text-xl">{plan.name}</CardTitle>
                <p className="text-sm text-gray-500 mt-1">{plan.description}</p>

                {/* Price */}
                <div className="mt-4">
                  <span className="text-4xl font-bold text-gray-900">
                    {plan.price}
                  </span>
                  <span className="text-gray-500 ml-1">/sesi</span>
                </div>
              </CardHeader>

              <CardContent className="flex-grow">
                {/* Features List */}
                <ul className="space-y-3">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-green-600" />
                      </div>
                      <span className="text-gray-600 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter>
                <Link href={`/reservasi?plan=${plan.id}`} className="w-full">
                  <Button
                    variant={plan.buttonVariant}
                    className="w-full"
                    size="lg"
                  >
                    Pesan Sekarang
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* Bottom Note */}
        <p className="text-center text-gray-500 mt-12 text-sm">
          Semua harga sudah termasuk pajak. Hubungi kami untuk hewan dengan
          ukuran khusus.
        </p>
      </div>
    </section>
  );
}
