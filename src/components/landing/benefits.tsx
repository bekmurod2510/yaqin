import {
  ClockIcon,
  IdCardIcon,
  LeafIcon,
  MapPinIcon,
  ShieldIcon,
  WalletIcon,
} from "../icons";

const BENEFITS = [
  {
    Icon: ShieldIcon,
    title: "Depozit bilan himoyalangan",
    text: "Depozit buyum egasini ham, ijarachini ham himoya qiladi.",
  },
  {
    Icon: IdCardIcon,
    title: "Shaxs tasdiqlanadi",
    text: "Buyum topshirilayotganda talaba guvohnomasi va pasport tekshiriladi.",
  },
  {
    Icon: WalletIcon,
    title: "Sotib olishdan arzon",
    text: "Bir-ikki marta ishlatish uchun to‘liq narxni to‘lash shart emas.",
  },
  {
    Icon: MapPinIcon,
    title: "O‘z hududingizda",
    text: "Kerakli buyum ko‘pincha eng yaqin do‘kondan ham yaqinroqda bo‘ladi.",
  },
  {
    Icon: ClockIcon,
    title: "O‘zingizga qulay vaqtda",
    text: "Darsdan keyin yoki dam olish kunlari: vaqtni egasi bilan kelishasiz.",
  },
  {
    Icon: LeafIcon,
    title: "Tabiat uchun foydali",
    text: "Buyum qancha ko‘p ishlatilsa, shuncha yaxshi.",
  },
];

export function Benefits() {
  return (
    <section className="px-5 py-16">
      <div className="mx-auto grid max-w-[1600px] gap-y-14 md:grid-cols-2">
        {BENEFITS.map(({ Icon, title, text }) => (
          <div key={title} className="text-center">
            <div className="mx-auto grid size-[130px] place-items-center rounded-full bg-brand">
              <Icon className="size-16" />
            </div>
            <h3 className="mt-5 text-[30px] font-bold">{title}</h3>
            <p className="mt-3 text-[19px]">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
