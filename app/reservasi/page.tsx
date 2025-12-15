"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ChatbotPopup } from "@/components/ChatbotPopup";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  MapPin,
  MessageCircle,
  Check,
  Sparkles,
  Crown,
  Star,
} from "lucide-react";

const planDetails = {
  basic: {
    name: "Basic Plan",
    price: "Rp 75.000",
    icon: Star,
    features: ["Mandi bersih & segar", "Potong kuku", "Membersihkan telinga"],
  },
  silver: {
    name: "Silver Plan",
    price: "Rp 125.000",
    icon: Sparkles,
    features: [
      "Semua layanan Basic",
      "Blow dry profesional",
      "Parfum khusus hewan",
      "Sisir bulu halus",
    ],
  },
  gold: {
    name: "Gold Plan",
    price: "Rp 200.000",
    icon: Crown,
    features: [
      "Semua layanan Silver",
      "Styling bulu kreatif",
      "Treatment anti kutu",
      "Vitamin coat premium",
      "Massage relaksasi",
    ],
  },
};

const whatsappContacts = [
  { city: "Jakarta", phone: "6281234567801", address: "Jl. Sudirman No. 123" },
  { city: "Tangerang", phone: "6281234567802", address: "Jl. BSD Raya No. 45" },
  { city: "Bekasi", phone: "6281234567803", address: "Jl. Ahmad Yani No. 78" },
];

function ReservasiContent() {
  const searchParams = useSearchParams();
  const planParam = searchParams.get("plan") || "basic";
  const plan =
    planDetails[planParam as keyof typeof planDetails] || planDetails.basic;
  const PlanIcon = plan.icon;

  const [formData, setFormData] = useState({
    ownerName: "",
    petName: "",
    notes: "",
  });
  const [errors, setErrors] = useState<{ petName?: string }>({});

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (name === "petName" && value) {
      setErrors((prev) => ({ ...prev, petName: undefined }));
    }
  };

  const generateWhatsAppUrl = (phone: string) => {
    if (!formData.petName) {
      setErrors({ petName: "Nama pet wajib diisi" });
      return null;
    }

    const message = `Halo, saya ingin reservasi grooming plan ${plan.name.toUpperCase()}

Nama Pemilik: ${formData.ownerName || "-"}
Nama Pet: ${formData.petName}
${formData.notes ? `Catatan: ${formData.notes}` : ""}

Terima kasih! 🐾`;

    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  };

  const handleWhatsAppClick = (phone: string) => {
    const url = generateWhatsAppUrl(phone);
    if (url) {
      window.open(url, "_blank");
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <Navbar />

      <div className="pt-24 pb-16">
        <div className="container-custom">
          {/* Back Button */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-green-600 mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Home</span>
          </Link>

          <div className="grid lg:grid-cols-5 gap-8">
            {/* Left Column - Form */}
            <div className="lg:col-span-3 space-y-8">
              {/* Page Title */}
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                  Reservasi Grooming
                </h1>
                <p className="text-gray-600">
                  Lengkapi form di bawah ini untuk melakukan reservasi grooming
                </p>
              </div>

              {/* Form Card */}
              <Card className="border-0 shadow-xl shadow-green-500/5">
                <CardHeader>
                  <CardTitle className="text-xl">Data Reservasi</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <Input
                    label="Nama Pemilik"
                    name="ownerName"
                    placeholder="Masukkan nama Anda"
                    value={formData.ownerName}
                    onChange={handleChange}
                  />

                  <Input
                    label="Nama Pet"
                    name="petName"
                    placeholder="Masukkan nama hewan peliharaan"
                    value={formData.petName}
                    onChange={handleChange}
                    required
                    error={errors.petName}
                  />

                  <Textarea
                    label="Catatan Tambahan"
                    name="notes"
                    placeholder="Contoh: Kucing saya takut air, mohon handle dengan lembut"
                    value={formData.notes}
                    onChange={handleChange}
                  />
                </CardContent>
              </Card>

              {/* WhatsApp Contacts */}
              <Card className="border-0 shadow-xl shadow-green-500/5">
                <CardHeader>
                  <CardTitle className="text-xl flex items-center gap-2">
                    <MessageCircle className="w-5 h-5 text-green-600" />
                    Pilih Lokasi & Hubungi via WhatsApp
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {whatsappContacts.map((contact) => (
                      <button
                        key={contact.city}
                        onClick={() => handleWhatsAppClick(contact.phone)}
                        className="group p-4 bg-green-50 hover:bg-green-100 rounded-2xl text-left transition-all hover:shadow-md"
                      >
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                            <MapPin className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900">
                              {contact.city}
                            </p>
                            <p className="text-sm text-gray-500 mt-0.5">
                              {contact.address}
                            </p>
                            <p className="text-xs text-green-600 mt-2 font-medium">
                              Tap untuk WhatsApp →
                            </p>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column - Plan Summary */}
            <div className="lg:col-span-2">
              <div className="sticky top-24">
                <Card className="border-2 border-green-200 shadow-xl shadow-green-500/10">
                  <CardHeader className="text-center pb-2">
                    <Badge
                      variant={
                        planParam === "gold"
                          ? "best"
                          : planParam === "silver"
                          ? "popular"
                          : "default"
                      }
                      className="mx-auto mb-4"
                    >
                      Paket Terpilih
                    </Badge>

                    <div
                      className={`w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center ${
                        planParam === "gold"
                          ? "bg-gradient-to-br from-yellow-400 to-yellow-500"
                          : planParam === "silver"
                          ? "bg-gradient-to-br from-green-400 to-green-600"
                          : "bg-gradient-to-br from-gray-100 to-gray-200"
                      }`}
                    >
                      <PlanIcon
                        className={`w-8 h-8 ${
                          planParam === "gold" || planParam === "silver"
                            ? "text-white"
                            : "text-gray-600"
                        }`}
                      />
                    </div>

                    <CardTitle className="text-2xl">{plan.name}</CardTitle>
                    <div className="mt-2">
                      <span className="text-3xl font-bold text-green-600">
                        {plan.price}
                      </span>
                      <span className="text-gray-500">/sesi</span>
                    </div>
                  </CardHeader>

                  <CardContent>
                    <div className="border-t border-green-100 pt-4">
                      <p className="text-sm font-medium text-gray-700 mb-3">
                        Termasuk layanan:
                      </p>
                      <ul className="space-y-2">
                        {plan.features.map((feature, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                              <Check className="w-3 h-3 text-green-600" />
                            </div>
                            <span className="text-sm text-gray-600">
                              {feature}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Change Plan Link */}
                    <div className="mt-6 pt-4 border-t border-green-100 text-center">
                      <Link
                        href="/#pricing"
                        className="text-sm text-green-600 hover:text-green-700 font-medium"
                      >
                        Ganti Paket →
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
      <ChatbotPopup />
    </main>
  );
}

export default function ReservasiPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-500"></div>
        </div>
      }
    >
      <ReservasiContent />
    </Suspense>
  );
}
