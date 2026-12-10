import type { Metadata } from "next";
import { Lato } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "700", "900"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: {
    default: "Yaqin: sotib olmang, ijaraga oling",
    template: "%s | Yaqin",
  },
  description:
    "Kerakli buyumni yaqiningizdagi odamdan bir necha kunga ijaraga oling.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="uz" className={`${lato.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-page font-sans text-white">
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
