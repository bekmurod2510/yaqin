"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { createListing, createRequest, logIn, signUp } from "@/app/actions";
import { CATEGORIES, DISTRICTS } from "@/lib/constants";
import { formatPrice } from "@/lib/format";
import type { FormState } from "@/lib/form-state";

const inputClass =
  "w-full rounded-xl border border-line bg-card px-4 py-3 text-[17px] outline-none focus:border-action [color-scheme:dark]";

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[15px] text-muted">{label}</span>
      {children}
      {hint && <span className="mt-1.5 block text-sm text-muted">{hint}</span>}
    </label>
  );
}

function Message({ state }: { state: FormState }) {
  if (state?.error) {
    return (
      <p role="alert" className="rounded-xl border border-coral/50 bg-coral/10 px-4 py-3 text-[17px] text-coral">
        {state.error}
      </p>
    );
  }
  if (state?.ok) {
    return (
      <p role="status" className="rounded-xl border border-action/50 bg-action/10 px-4 py-3 text-[17px] text-action">
        {state.ok}
      </p>
    );
  }
  return null;
}

function Submit({ pending, children }: { pending: boolean; children: React.ReactNode }) {
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full cursor-pointer rounded-full bg-action px-7 py-3.5 text-[17px] font-bold text-page hover:brightness-95 disabled:cursor-wait disabled:opacity-60"
    >
      {pending ? "Kuting…" : children}
    </button>
  );
}

/* ---------- Login and sign-up ---------- */

export function AuthForm({ mode, next }: { mode: "login" | "signup"; next: string }) {
  const [state, action, pending] = useActionState(
    mode === "login" ? logIn : signUp,
    undefined,
  );
  const other = `${mode === "login" ? "/signup" : "/login"}?next=${encodeURIComponent(next)}`;

  return (
    <form action={action} className="space-y-5">
      <input type="hidden" name="next" value={next} />
      {mode === "signup" && (
        <>
          <Field label="Ism">
            <input name="name" required minLength={2} autoComplete="name" className={inputClass} />
          </Field>
          <Field
            label="Telefon raqam"
            hint="Faqat so‘rov qabul qilingandan keyin ikkinchi tomonga ko‘rinadi."
          >
            <input
              name="phone"
              type="tel"
              required
              placeholder="+998 90 123 45 67"
              autoComplete="tel"
              className={inputClass}
            />
          </Field>
        </>
      )}
      <Field label="Email">
        <input name="email" type="email" required autoComplete="email" className={inputClass} />
      </Field>
      <Field label="Parol" hint={mode === "signup" ? "Kamida 6 ta belgi." : undefined}>
        <input
          name="password"
          type="password"
          required
          minLength={6}
          autoComplete={mode === "login" ? "current-password" : "new-password"}
          className={inputClass}
        />
      </Field>

      <Message state={state} />
      <Submit pending={pending}>{mode === "login" ? "Kirish" : "Ro‘yxatdan o‘tish"}</Submit>

      <p className="text-center text-[17px] text-muted">
        {mode === "login" ? "Hisobingiz yo‘qmi? " : "Hisobingiz bormi? "}
        <Link href={other} className="text-action hover:underline">
          {mode === "login" ? "Ro‘yxatdan o‘ting" : "Kiring"}
        </Link>
      </p>
    </form>
  );
}

/* ---------- New item ---------- */

export function ListingForm() {
  const [state, action, pending] = useActionState(createListing, undefined);

  return (
    <form action={action} className="space-y-5">
      <Field label="Sarlavha">
        <input
          name="title"
          required
          minLength={3}
          maxLength={80}
          placeholder="Masalan: 4 kishilik palatka"
          className={inputClass}
        />
      </Field>
      <Field label="Tavsif">
        <textarea
          name="description"
          required
          minLength={10}
          maxLength={1000}
          rows={5}
          placeholder="Buyumning holati, to‘plamga nimalar kirishi va boshqa muhim ma’lumotlar"
          className={inputClass}
        />
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Toifa">
          <select name="category" required defaultValue="" className={inputClass}>
            <option value="" disabled>
              Tanlang
            </option>
            {CATEGORIES.map((category) => (
              <option key={category.slug} value={category.slug}>
                {category.name}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Tuman">
          <select name="district" required defaultValue="" className={inputClass}>
            <option value="" disabled>
              Tanlang
            </option>
            {DISTRICTS.map((district) => (
              <option key={district} value={district}>
                {district}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Kunlik narx (so‘m)">
          <input
            name="pricePerDay"
            type="number"
            required
            min={1000}
            step={1000}
            placeholder="80000"
            className={inputClass}
          />
        </Field>
        <Field label="Depozit (so‘m)" hint="Ixtiyoriy. Buyum qaytarilganda qaytariladi.">
          <input
            name="deposit"
            type="number"
            min={0}
            step={1000}
            placeholder="300000"
            className={inputClass}
          />
        </Field>
      </div>

      <Field label="Rasmlar" hint="Ko‘pi bilan 4 ta rasm: JPG, PNG yoki WEBP, har biri 8 MB gacha.">
        <input
          name="images"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          className={`${inputClass} file:mr-4 file:cursor-pointer file:rounded-full file:border-0 file:bg-brand file:px-4 file:py-2 file:font-bold file:text-white`}
        />
      </Field>

      <Message state={state} />
      <Submit pending={pending}>E’lonni joylash</Submit>
    </form>
  );
}

/* ---------- Rental request ---------- */

export function RequestForm({
  itemId,
  pricePerDay,
  today,
}: {
  itemId: string;
  pricePerDay: number;
  today: string;
}) {
  const [state, action, pending] = useActionState(createRequest, undefined);
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [message, setMessage] = useState("");

  const days =
    start && end && end >= start
      ? Math.round((Date.parse(end) - Date.parse(start)) / 86_400_000) + 1
      : 0;

  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="itemId" value={itemId} />
      <div className="grid grid-cols-2 gap-3">
        <Field label="Boshlanish kuni">
          <input
            name="startDate"
            type="date"
            required
            min={today}
            value={start}
            onChange={(event) => setStart(event.target.value)}
            className={inputClass}
          />
        </Field>
        <Field label="Tugash kuni">
          <input
            name="endDate"
            type="date"
            required
            min={start || today}
            value={end}
            onChange={(event) => setEnd(event.target.value)}
            className={inputClass}
          />
        </Field>
      </div>
      <Field label="Egasiga xabar (ixtiyoriy)">
        <textarea
          name="message"
          maxLength={500}
          rows={3}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          className={inputClass}
        />
      </Field>

      {days > 0 && (
        <p className="text-[17px]">
          {days} kun × {formatPrice(pricePerDay)} ={" "}
          <b>{formatPrice(days * pricePerDay)}</b>
        </p>
      )}

      <Message state={state} />
      <Submit pending={pending}>So‘rov yuborish</Submit>
    </form>
  );
}
