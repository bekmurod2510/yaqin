import Image from "next/image";
import { publicFileExists } from "@/lib/public-file";
import { CapIcon, StarIcon, TagIcon } from "../icons";

/**
 * Three cards with a round picture each.
 * To use a photo instead of the icon, add public/images/why-1.jpg, why-2.jpg, why-3.jpg.
 */
const CARDS = [
  {
    photo: "/images/why-1.jpg",
    Icon: CapIcon,
    title: "Talabalar uchun, kampus yonida",
    text: "Yaqin Toshkent talabalari uchun yaratilgan. Buyum egasi ham, ijarachi ham bir-biriga yaqin, shuning uchun buyumni olish va qaytarish oson.",
  },
  {
    photo: "/images/why-2.jpg",
    Icon: StarIcon,
    title: "Eng ko‘p so‘raladigan buyumlar",
    text: "Nimani ijaraga berishni bilmayapsizmi? Kamera, palatka va o‘yin konsollari eng ko‘p qidiriladi.",
  },
  {
    photo: "/images/why-3.jpg",
    Icon: TagIcon,
    title: "Bir dam olish kuni uchun sotib olish shart emas",
    text: "Yiliga bir-ikki marta kerak bo‘ladigan buyumga to‘liq narx to‘lamang. Ijaraga oling, pulingiz ham, uyingizdagi joy ham tejaladi.",
  },
];

export function WhyYaqin() {
  return (
    <section className="px-5 pt-14">
      <h2 className="text-center text-[28px] font-bold">Nega aynan Yaqin?</h2>
      <div className="mx-auto mt-6 grid max-w-[1225px] gap-8 md:grid-cols-3 lg:gap-[50px]">
        {CARDS.map(({ photo, Icon, title, text }) => (
          <article
            key={title}
            className="rounded-[32px] bg-[#212121] px-7 pb-10 pt-8 text-center"
          >
            <div className="relative mx-auto grid size-[187px] place-items-center overflow-hidden rounded-full bg-[linear-gradient(135deg,#7b3384,#2b2a4d)]">
              {publicFileExists(photo) ? (
                <Image src={photo} alt="" fill sizes="187px" className="object-cover" />
              ) : (
                <Icon className="size-20" />
              )}
            </div>
            <h3 className="mt-6 text-[19px] font-bold leading-[35px]">{title}</h3>
            <p className="mt-3 text-[19px] leading-[30px] text-muted">{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
