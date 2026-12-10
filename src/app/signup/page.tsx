import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuthForm } from "@/components/forms";
import { SiteHeader } from "@/components/site-header";
import { getCurrentUser, safeNext } from "@/lib/auth";

export const metadata: Metadata = { title: "Ro‘yxatdan o‘tish" };

export default async function SignupPage({ searchParams }: PageProps<"/signup">) {
  const params = await searchParams;
  const next = safeNext(typeof params.next === "string" ? params.next : undefined);
  if (await getCurrentUser()) redirect(next);

  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-[460px] px-5 pb-20 pt-14">
        <h1 className="text-[40px] font-black leading-tight">Ro‘yxatdan o‘tish</h1>
        <div className="mt-8">
          <AuthForm mode="signup" next={next} />
        </div>
      </main>
    </>
  );
}
