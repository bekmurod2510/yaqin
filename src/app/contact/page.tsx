import type { Metadata } from "next";
import { ContentPage } from "@/components/content-page";
import { CONTACT } from "@/lib/constants";

export const metadata: Metadata = { title: "Aloqa" };

export default function ContactPage() {
  const rows = [
    CONTACT.telegram && {
      label: "Telegram",
      value: `@${CONTACT.telegram}`,
      href: `https://t.me/${CONTACT.telegram}`,
    },
    CONTACT.email && {
      label: "Email",
      value: CONTACT.email,
      href: `mailto:${CONTACT.email}`,
    },
    CONTACT.phone && {
      label: "Telefon",
      value: CONTACT.phone,
      href: `tel:${CONTACT.phone.replace(/\s/g, "")}`,
    },
  ].filter((row) => !!row);

  return (
    <ContentPage
      title="Aloqa"
      intro="Savol yoki taklifingiz bormi? Bizga yozing, imkon qadar tez javob beramiz."
    >
      {rows.length > 0 ? (
        <dl className="space-y-4">
          {rows.map((row) => (
            <div
              key={row.label}
              className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-line bg-card px-6 py-5"
            >
              <dt className="text-[17px] text-muted">{row.label}</dt>
              <dd>
                <a href={row.href} className="text-xl font-bold text-coral hover:underline">
                  {row.value}
                </a>
              </dd>
            </div>
          ))}
        </dl>
      ) : (
        <p className="rounded-2xl border border-line bg-card p-6 text-[17px] text-muted">
          Aloqa ma’lumotlari tez orada qo‘shiladi.
        </p>
      )}

      <p className="mt-10 text-[17px] leading-relaxed text-muted">
        Yaqin: New Uzbekistan University talabalari loyihasi, Toshkent.
      </p>
    </ContentPage>
  );
}
