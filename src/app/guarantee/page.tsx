import type { Metadata } from "next";
import { ContentPage, Steps } from "@/components/content-page";

export const metadata: Metadata = { title: "Kafolat" };

const SAFETY_STEPS = [
  {
    title: "Ijarachi tekshiriladi",
    text: "Buyum topshirilayotganda ijarachining talaba guvohnomasi va pasporti tekshiriladi.",
  },
  {
    title: "Depozit oldindan ma’lum",
    text: "Depozit miqdori e’londa ko‘rsatiladi. Buyum butun qaytarilsa, depozit to‘liq qaytariladi.",
  },
  {
    title: "Oldin va keyin suratga olinadi",
    text: "Ikkala tomon buyumni topshirishda ham, qaytarishda ham suratga oladi. Shunda buyumning holati bo‘yicha bahs bo‘lmaydi.",
  },
  {
    title: "Buyum shikastlansa",
    text: "Ta’mirlash xarajati depozitdan qoplanadi. Xarajat depozitdan oshsa, qolgan qismini ijarachi to‘laydi.",
  },
];

export default function GuaranteePage() {
  return (
    <ContentPage
      title="Kafolat"
      intro="Notanish odamga buyum berish yoki undan buyum olish ishonchni talab qiladi. Shuning uchun har bir ijarada quyidagi qoidalarga amal qilinadi."
    >
      <Steps steps={SAFETY_STEPS} />

      <p className="mt-12 rounded-2xl border border-line bg-card p-6 text-[17px] leading-relaxed text-muted">
        Yaqin hozir sinov bosqichida. Ijara haqi va depozit buyum egasi bilan
        ijarachi o‘rtasida to‘g‘ridan-to‘g‘ri hal qilinadi; Yaqin pul
        o‘tkazmalarini qabul qilmaydi.
      </p>
    </ContentPage>
  );
}
