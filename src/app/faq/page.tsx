import type { Metadata } from "next";
import { ContentPage } from "@/components/content-page";

export const metadata: Metadata = { title: "Savol-javob" };

const QUESTIONS = [
  {
    q: "Yaqin nima?",
    a: "Yaqin talabalar bir-biridan buyumlarni qisqa muddatga ijaraga oladigan platforma. Kamera, palatka yoki drel bir-ikki kunga kerak bo‘lsa, uni sotib olish o‘rniga yaqiningizdagi odamdan ijaraga olasiz.",
  },
  {
    q: "Kimlar foydalanishi mumkin?",
    a: "Loyiha hozir sinov bosqichida va Toshkentdagi talabalar uchun mo‘ljallangan.",
  },
  {
    q: "E’lon joylash pullikmi?",
    a: "Yo‘q, e’lon joylash bepul.",
  },
  {
    q: "Narxni kim belgilaydi?",
    a: "Kunlik ijara narxi va depozit miqdorini buyum egasi o‘zi belgilaydi.",
  },
  {
    q: "Depozit nima uchun kerak?",
    a: "Depozit buyum shikastlangan yoki qaytarilmagan holatda egasini himoya qiladi. Buyum butun qaytarilsa, depozit to‘liq qaytariladi.",
  },
  {
    q: "Buyumni qayerdan olaman?",
    a: "Egasi bilan kelishilgan joydan. Odatda bu kampus yoki e’londa ko‘rsatilgan tuman bo‘ladi.",
  },
  {
    q: "Buyum shikastlansa nima bo‘ladi?",
    a: "Ta’mirlash xarajati depozitdan qoplanadi. Xarajat depozitdan oshsa, qolgan qismini ijarachi to‘laydi. Batafsil ma’lumot “Kafolat” sahifasida.",
  },
  {
    q: "To‘lov qanday amalga oshiriladi?",
    a: "Sinov bosqichida ijara haqi va depozit buyum topshirilayotganda egasi bilan to‘g‘ridan-to‘g‘ri hal qilinadi.",
  },
];

export default function FaqPage() {
  return (
    <ContentPage title="Savol-javob">
      <div className="space-y-4">
        {QUESTIONS.map(({ q, a }) => (
          <details
            key={q}
            className="group rounded-2xl border border-line bg-card px-6 py-5"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-xl font-bold">
              {q}
              <span className="text-2xl text-muted transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="mt-3 text-[17px] leading-relaxed text-muted">{a}</p>
          </details>
        ))}
      </div>
    </ContentPage>
  );
}
