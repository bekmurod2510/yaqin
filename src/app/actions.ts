"use server";

import { randomUUID } from "crypto";
import { promises as fs } from "fs";
import path from "path";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  endSession,
  getCurrentUser,
  hashPassword,
  safeNext,
  sessionReady,
  startSession,
  verifyPassword,
} from "@/lib/auth";
import { CATEGORIES, DISTRICTS } from "@/lib/constants";
import { daysBetween, isIsoDate, rangesOverlap, todayInTashkent } from "@/lib/dates";
import { updateDb, readDb, UserError, type Db, type User } from "@/lib/db";
import type { FormState } from "@/lib/form-state";

const ITEMS_DIR = path.join(process.cwd(), "public", "items");
const IMAGE_TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};
const MAX_IMAGES = 4;
const MAX_IMAGE_BYTES = 8 * 1024 * 1024;

const CANNOT_SAVE =
  "Saqlab bo‘lmadi. Bu serverda ma’lumotlar faqat o‘qiladi; o‘zgartirish uchun saytni o‘z kompyuteringizda ishga tushiring.";
const LOGIN_FIRST = "Avval tizimga kiring.";
const NOT_CONFIGURED = "Server sozlanmagan: SESSION_SECRET o‘zgaruvchisi kerak.";

function text(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function amount(formData: FormData, key: string): number {
  const digits = text(formData, key).replace(/\s/g, "");
  return /^\d+$/.test(digits) ? Number(digits) : NaN;
}

function newId(): string {
  return randomUUID().slice(0, 8);
}

/** Runs a change on data/db.json and turns failures into a message for the form. */
async function save<T>(change: (db: Db) => T): Promise<{ value: T } | { error: string }> {
  try {
    return { value: await updateDb(change) };
  } catch (error) {
    if (error instanceof UserError) return { error: error.message };
    console.error(error);
    return { error: CANNOT_SAVE };
  }
}

/* ---------- Login ---------- */

export async function signUp(_prev: FormState, formData: FormData): Promise<FormState> {
  if (!sessionReady()) return { error: NOT_CONFIGURED };

  const name = text(formData, "name");
  const email = text(formData, "email").toLowerCase();
  const phone = text(formData, "phone");
  const password = String(formData.get("password") ?? "");

  if (name.length < 2) return { error: "Ismingizni kiriting." };
  if (!/^\S+@\S+\.\S+$/.test(email)) return { error: "Email manzil noto‘g‘ri." };
  if (phone.replace(/\D/g, "").length < 9) {
    return { error: "Telefon raqamini to‘liq kiriting." };
  }
  if (password.length < 6) {
    return { error: "Parol kamida 6 ta belgidan iborat bo‘lsin." };
  }

  const saved = await save((db) => {
    if (db.users.some((user) => user.email === email)) {
      throw new UserError("Bu email bilan allaqachon ro‘yxatdan o‘tilgan.");
    }
    const user: User = {
      id: newId(),
      name,
      email,
      phone,
      passwordHash: hashPassword(password),
    };
    db.users.push(user);
    return user;
  });
  if ("error" in saved) return saved;

  await startSession(saved.value);
  redirect(safeNext(text(formData, "next")));
}

export async function logIn(_prev: FormState, formData: FormData): Promise<FormState> {
  if (!sessionReady()) return { error: NOT_CONFIGURED };

  const email = text(formData, "email").toLowerCase();
  const password = String(formData.get("password") ?? "");

  const { users } = await readDb();
  const user = users.find((candidate) => candidate.email === email);
  if (!user || !verifyPassword(password, user.passwordHash)) {
    return { error: "Email yoki parol noto‘g‘ri." };
  }

  await startSession(user);
  redirect(safeNext(text(formData, "next")));
}

export async function logOut(): Promise<void> {
  await endSession();
  redirect("/");
}

/* ---------- Items ---------- */

export async function createListing(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const user = await getCurrentUser();
  if (!user) return { error: LOGIN_FIRST };

  const title = text(formData, "title");
  const description = text(formData, "description");
  const category = text(formData, "category");
  const district = text(formData, "district");
  const pricePerDay = amount(formData, "pricePerDay");
  const deposit = text(formData, "deposit") ? amount(formData, "deposit") : 0;

  if (title.length < 3 || title.length > 80) {
    return { error: "Sarlavha 3 dan 80 tagacha belgidan iborat bo‘lsin." };
  }
  if (description.length < 10 || description.length > 1000) {
    return { error: "Tavsif 10 dan 1000 tagacha belgidan iborat bo‘lsin." };
  }
  if (!CATEGORIES.some((c) => c.slug === category)) return { error: "Toifani tanlang." };
  if (!DISTRICTS.some((d) => d === district)) return { error: "Tumanni tanlang." };
  if (!(pricePerDay >= 1000 && pricePerDay <= 100_000_000)) {
    return { error: "Kunlik narxni so‘mda kiriting (kamida 1 000)." };
  }
  if (!(deposit >= 0 && deposit <= 1_000_000_000)) {
    return { error: "Depozit miqdori noto‘g‘ri." };
  }

  const files = formData
    .getAll("images")
    .filter((file): file is File => file instanceof File && file.size > 0);
  if (files.length > MAX_IMAGES) {
    return { error: `Ko‘pi bilan ${MAX_IMAGES} ta rasm yuklash mumkin.` };
  }
  for (const file of files) {
    if (!IMAGE_TYPES[file.type]) {
      return { error: "Rasmlar JPG, PNG yoki WEBP formatida bo‘lsin." };
    }
    if (file.size > MAX_IMAGE_BYTES) {
      return { error: "Har bir rasm 8 MB dan oshmasin." };
    }
  }

  const id = newId();
  const images: string[] = [];
  try {
    await fs.mkdir(ITEMS_DIR, { recursive: true });
    for (const [index, file] of files.entries()) {
      const name = `${id}-${index + 1}.${IMAGE_TYPES[file.type]}`;
      await fs.writeFile(path.join(ITEMS_DIR, name), Buffer.from(await file.arrayBuffer()));
      images.push(`/items/${name}`);
    }
  } catch (error) {
    console.error(error);
    return { error: CANNOT_SAVE };
  }

  const saved = await save((db) => {
    db.items.push({
      id,
      title,
      description,
      category,
      pricePerDay,
      deposit,
      district,
      images,
      ownerId: user.id,
      createdAt: new Date().toISOString(),
    });
  });
  if ("error" in saved) return saved;

  revalidatePath("/");
  redirect(`/listings/${id}`);
}

export async function deleteListing(formData: FormData): Promise<void> {
  const user = await getCurrentUser();
  if (!user) redirect("/login?next=/my");
  const id = text(formData, "id");

  const saved = await save((db) => {
    const item = db.items.find((candidate) => candidate.id === id);
    if (!item || item.ownerId !== user.id) {
      throw new UserError("Bu e’lonni o‘chira olmaysiz.");
    }
    db.items = db.items.filter((candidate) => candidate.id !== id);
    db.requests = db.requests.filter((request) => request.itemId !== id);
    return item.images;
  });
  if ("error" in saved) redirect(`/my?xato=${encodeURIComponent(saved.error)}`);

  // Remove only the pictures this item uploaded: /items/<id>-<n>.<ext>
  for (const image of saved.value) {
    const name = path.basename(image);
    if (image === `/items/${name}` && name.startsWith(`${id}-`)) {
      await fs.rm(path.join(ITEMS_DIR, name), { force: true }).catch(() => {});
    }
  }

  revalidatePath("/");
  redirect("/my");
}

/* ---------- Rental requests ---------- */

export async function createRequest(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const user = await getCurrentUser();
  if (!user) return { error: LOGIN_FIRST };

  const itemId = text(formData, "itemId");
  const startDate = text(formData, "startDate");
  const endDate = text(formData, "endDate");
  const message = text(formData, "message");

  if (!isIsoDate(startDate) || !isIsoDate(endDate)) {
    return { error: "Boshlanish va tugash kunlarini tanlang." };
  }
  if (startDate < todayInTashkent()) return { error: "O‘tgan kunni tanlab bo‘lmaydi." };
  if (endDate < startDate) {
    return { error: "Tugash kuni boshlanish kunidan oldin bo‘lmasin." };
  }
  const days = daysBetween(startDate, endDate);
  if (days > 30) return { error: "Bir so‘rov ko‘pi bilan 30 kunga bo‘lishi mumkin." };
  if (message.length > 500) return { error: "Xabar 500 belgidan oshmasin." };

  const saved = await save((db) => {
    const item = db.items.find((candidate) => candidate.id === itemId);
    if (!item) throw new UserError("E’lon topilmadi.");
    if (item.ownerId === user.id) {
      throw new UserError("O‘z e’loningizga so‘rov yubora olmaysiz.");
    }
    if (!db.users.some((candidate) => candidate.id === item.ownerId)) {
      throw new UserError("Bu namuna e’lon, unga so‘rov yuborib bo‘lmaydi.");
    }
    const taken = db.requests.some(
      (request) =>
        request.itemId === itemId &&
        request.status === "accepted" &&
        rangesOverlap(startDate, endDate, request.startDate, request.endDate),
    );
    if (taken) throw new UserError("Bu kunlarda buyum band. Boshqa kunlarni tanlang.");

    db.requests.push({
      id: newId(),
      itemId,
      renterId: user.id,
      startDate,
      endDate,
      message,
      totalPrice: days * item.pricePerDay,
      status: "pending",
      createdAt: new Date().toISOString(),
    });
  });
  if ("error" in saved) return saved;

  return { ok: "So‘rov yuborildi. Javobni “Mening sahifam” bo‘limida ko‘rasiz." };
}

/** The owner accepts or declines a pending request. */
export async function respondToRequest(formData: FormData): Promise<void> {
  const user = await getCurrentUser();
  if (!user) redirect("/login?next=/my");
  const id = text(formData, "id");
  const decision = text(formData, "decision") === "accepted" ? "accepted" : "declined";

  const saved = await save((db) => {
    const request = db.requests.find((candidate) => candidate.id === id);
    const item = request && db.items.find((candidate) => candidate.id === request.itemId);
    if (!request || !item || item.ownerId !== user.id) {
      throw new UserError("Bu so‘rovga javob bera olmaysiz.");
    }
    if (request.status !== "pending") {
      throw new UserError("Bu so‘rovga allaqachon javob berilgan.");
    }
    if (decision === "accepted") {
      const taken = db.requests.some(
        (other) =>
          other.id !== request.id &&
          other.itemId === request.itemId &&
          other.status === "accepted" &&
          rangesOverlap(request.startDate, request.endDate, other.startDate, other.endDate),
      );
      if (taken) {
        throw new UserError("Bu kunlar uchun boshqa so‘rov allaqachon qabul qilingan.");
      }
    }
    request.status = decision;
  });

  redirect("error" in saved ? `/my?xato=${encodeURIComponent(saved.error)}` : "/my");
}

/** The renter withdraws a request that is still pending or already accepted. */
export async function cancelRequest(formData: FormData): Promise<void> {
  const user = await getCurrentUser();
  if (!user) redirect("/login?next=/my");
  const id = text(formData, "id");

  const saved = await save((db) => {
    const request = db.requests.find((candidate) => candidate.id === id);
    if (!request || request.renterId !== user.id) {
      throw new UserError("Bu so‘rovni bekor qila olmaysiz.");
    }
    if (request.status !== "pending" && request.status !== "accepted") {
      throw new UserError("Bu so‘rovni endi bekor qilib bo‘lmaydi.");
    }
    request.status = "cancelled";
  });

  redirect("error" in saved ? `/my?xato=${encodeURIComponent(saved.error)}` : "/my");
}
