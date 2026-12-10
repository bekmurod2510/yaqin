import type { Metadata } from "next";
import { ContentPage, Steps } from "@/components/content-page";

export const metadata: Metadata = { title: "Yaqin qanday ishlaydi" };

const RENTER_STEPS = [
  {
    title: "Kerakli buyumni toping",
    text: "Qidiruvga buyum nomini yozing yoki toifalar bo‘yicha ko‘rib chiqing. Har bir e’londa kunlik narx, depozit va tuman ko‘rsatilgan.",
  },
  {
    title: "So‘rov yuboring",
    text: "Kerakli kunlarni tanlang va buyum egasiga so‘rov yuboring. Egasi so‘rovni qabul qilgach, bir-biringizning telefon raqamingizni ko‘rasiz.",
  },
  {
    title: "Buyumni oling",
    text: "Egasi bilan kelishilgan joyda uchrashing. Buyumni birga tekshiring va suratga oling.",
  },
  {
    title: "Vaqtida qaytaring",
    text: "Buyumni kelishilgan kuni qaytaring. Buyum butun bo‘lsa, depozit to‘liq qaytariladi.",
  },
];

const OWNER_STEPS = [
  {
    title: "E’lon joylang",
    text: "Buyumning rasmini, kunlik narxini va depozit miqdorini kiriting. E’lon joylash bepul.",
  },
  {
    title: "So‘rovlarni ko‘rib chiqing",
    text: "Ijaraga olmoqchi bo‘lganlardan so‘rov keladi. Qaysi birini qabul qilishni o‘zingiz hal qilasiz.",
  },
  {
    title: "Buyumni topshiring",
    text: "Uchrashganda ijarachining talaba guvohnomasi va pasportini tekshiring, buyumni birga suratga oling.",
  },
  {
    title: "Buyumni qaytarib oling",
    text: "Buyumni tekshirib qabul qiling va depozitni qaytaring.",
  },
];

export default function HowItWorksPage() {
  return (
    <ContentPage
      title="Yaqin qanday ishlaydi"
      intro="Yaqin orqali kerakli buyumni yaqiningizdagi odamdan bir necha kunga ijaraga olasiz yoki o‘zingizda bo‘sh turgan buyumni ijaraga berasiz."
    >
      <h2 className="text-[28px] font-bold">Ijaraga oluvchilar uchun</h2>
      <div className="mt-6">
        <Steps steps={RENTER_STEPS} />
      </div>

      <h2 className="mt-14 text-[28px] font-bold">Buyum egalari uchun</h2>
      <div className="mt-6">
        <Steps steps={OWNER_STEPS} />
      </div>
    </ContentPage>
  );
}
