import Image from "next/image";
import { publicFileExists } from "@/lib/public-file";
import { SearchBar } from "../search-bar";
import { SiteHeader } from "../site-header";
import { PopularCategories } from "./popular-categories";

/** Put your own photo at public/images/hero.jpg; until then a gradient is shown. */
const HERO_PHOTO = "/images/hero.jpg";

export function Hero() {
  const hasPhoto = publicFileExists(HERO_PHOTO);

  return (
    <section className="lg:flex">
      <div className="relative isolate flex min-h-[600px] flex-col overflow-hidden lg:min-h-[707px] lg:w-[71.4%] lg:rounded-br-[48px]">
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(135deg,#20402f_0%,#2b2a4d_48%,#4a3320_100%)]" />
        {hasPhoto && (
          <Image
            src={HERO_PHOTO}
            alt=""
            fill
            preload
            sizes="(min-width: 1024px) 72vw, 100vw"
            className="-z-10 object-cover"
          />
        )}
        <div className="absolute inset-0 -z-10 bg-black/35" />

        <SiteHeader variant="hero" />

        <div className="flex flex-1 flex-col items-center justify-center px-5 py-12 text-center">
          <h1 className="text-[40px] font-black leading-tight sm:text-5xl lg:text-[58px]">
            Sotib olmang, ijaraga oling
          </h1>
          <p className="mt-1 text-xl font-bold sm:text-[22px]">
            Yaqiningizdan, o‘zingizga qulay vaqtda
          </p>
          <SearchBar className="mt-6 w-full max-w-[900px]" />
        </div>
      </div>

      <aside className="px-5 py-10 lg:w-[28.6%] lg:px-10 lg:py-11">
        <PopularCategories />
      </aside>
    </section>
  );
}
