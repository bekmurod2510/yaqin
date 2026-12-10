import type { Metadata } from "next";
import { ListingForm } from "@/components/forms";
import { SiteHeader } from "@/components/site-header";
import { requireUser } from "@/lib/auth";

export const metadata: Metadata = { title: "E’lon joylash" };

export default async function NewListingPage() {
  await requireUser("/listings/new");

  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-[720px] px-5 pb-20 pt-14">
        <h1 className="text-[40px] font-black leading-tight">E’lon joylash</h1>
        <p className="mt-3 text-xl text-muted">
          Bo‘sh turgan buyumingizni ijaraga bering. E’lon joylash bepul.
        </p>
        <div className="mt-8">
          <ListingForm />
        </div>
      </main>
    </>
  );
}
