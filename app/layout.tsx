import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pet GroomKu - Professional Pet Grooming Services",
  description:
    "Layanan grooming hewan peliharaan profesional. Mandi, potong kuku, styling bulu, dan perawatan lengkap untuk anjing dan kucing kesayangan Anda.",
  keywords: [
    "pet grooming",
    "grooming anjing",
    "grooming kucing",
    "pet spa",
    "perawatan hewan",
  ],
  authors: [{ name: "Pet GroomKu" }],
  openGraph: {
    title: "Pet GroomKu - Professional Pet Grooming Services",
    description:
      "Layanan grooming hewan peliharaan profesional untuk anjing dan kucing kesayangan Anda.",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="antialiased">{children}</body>
    </html>
  );
}
