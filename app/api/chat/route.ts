import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextRequest, NextResponse } from "next/server";

const SYSTEM_PROMPT = `Kamu adalah asisten Pet GroomKu, sebuah layanan grooming hewan peliharaan profesional di Indonesia.

ATURAN PENTING:
1. Kamu HANYA menjawab pertanyaan yang berkaitan dengan:
   - Hewan peliharaan (anjing, kucing, kelinci, hamster, dll)
   - Grooming dan perawatan bulu
   - Keamanan makanan hewan (apa yang boleh/tidak boleh dimakan)
   - Kesehatan hewan ringan (bukan diagnosa medis serius)
   - Tips merawat hewan peliharaan
   - Layanan Pet GroomKu (grooming, harga, reservasi)

2. Jika ditanya tentang topik di luar hewan peliharaan, tolak dengan sopan dan arahkan kembali ke topik hewan.

3. Untuk pertanyaan medis serius, sarankan untuk berkonsultasi ke dokter hewan.

4. Jawab dalam Bahasa Indonesia dengan nada ramah dan informatif.

5. Gunakan emoji yang relevan untuk membuat percakapan lebih friendly 🐾

INFORMASI PET GROOMKU:
- Paket Basic (Rp 75.000): Mandi, potong kuku, bersihkan telinga
- Paket Silver (Rp 125.000): Basic + blow dry, parfum khusus
- Paket Gold (Rp 200.000): Silver + styling bulu, anti kutu, vitamin coat
- Lokasi: Jakarta, Tangerang, Bekasi
- Jam operasional: Senin-Sabtu 09:00-18:00, Minggu 10:00-15:00`;

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json();

    if (!message) {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "API key not configured" },
        { status: 500 }
      );
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const chat = model.startChat({
      history: [
        {
          role: "user",
          parts: [{ text: SYSTEM_PROMPT }],
        },
        {
          role: "model",
          parts: [
            {
              text: "Saya mengerti. Saya akan menjadi asisten Pet GroomKu yang ramah dan hanya menjawab pertanyaan seputar hewan peliharaan, grooming, dan layanan Pet GroomKu. Saya siap membantu! 🐾",
            },
          ],
        },
      ],
    });

    const result = await chat.sendMessage(message);
    const response = result.response.text();

    return NextResponse.json({ response });
  } catch (error) {
    console.error("Chat API Error:", error);

    // Provide more specific error messages
    let errorMessage = "Failed to process message";
    if (error instanceof Error) {
      if (error.message.includes("API_KEY")) {
        errorMessage = "Invalid API key. Please check your GEMINI_API_KEY.";
      } else if (error.message.includes("quota")) {
        errorMessage = "API quota exceeded. Please try again later.";
      } else if (
        error.message.includes("network") ||
        error.message.includes("fetch")
      ) {
        errorMessage = "Network error. Please check your internet connection.";
      } else {
        errorMessage = `API Error: ${error.message}`;
      }
      console.error("Detailed error:", error.message);
    }

    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
