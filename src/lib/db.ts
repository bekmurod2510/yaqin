import { promises as fs } from "fs";
import path from "path";

/**
 * The whole "database" is one file: data/db.json.
 * Pictures live in public/items/ and are referenced by path, e.g. "/items/tent.jpg".
 */
const DB_PATH = path.join(process.cwd(), "data", "db.json");

export type Item = {
  id: string;
  title: string;
  description: string;
  category: string; // slug from CATEGORIES
  pricePerDay: number; // UZS
  deposit: number; // UZS, 0 = none
  district: string; // one of DISTRICTS
  images: string[]; // paths under public/
  ownerId: string;
  createdAt: string; // ISO date
};

export type User = {
  id: string;
  name: string;
  email: string;
  phone: string;
  passwordHash: string;
};

export type Review = {
  id: string;
  author: string;
  text: string;
  rating: number; // 1-5
  itemId: string;
  createdAt: string; // ISO date
  sample?: boolean; // true = placeholder text, shown with a "Namuna" label
};

export type RequestStatus = "pending" | "accepted" | "declined" | "cancelled";

export type RentalRequest = {
  id: string;
  itemId: string;
  renterId: string;
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD, inclusive
  message: string;
  totalPrice: number; // UZS, fixed when the request is sent
  status: RequestStatus;
  createdAt: string; // ISO date
};

export type Db = {
  users: User[];
  items: Item[];
  reviews: Review[];
  requests: RentalRequest[];
};

/** Thrown inside updateDb() for problems the user should see (wrong owner, dates taken, ...). */
export class UserError extends Error {}

export async function readDb(): Promise<Db> {
  const parsed = JSON.parse(await fs.readFile(DB_PATH, "utf8")) as Partial<Db>;
  return { users: [], items: [], reviews: [], requests: [], ...parsed };
}

async function writeDb(db: Db): Promise<void> {
  await fs.writeFile(DB_PATH, JSON.stringify(db, null, 2) + "\n", "utf8");
}

let queue: Promise<unknown> = Promise.resolve();

/**
 * Read the file, change it, save it. Calls run one after another, so two saves
 * cannot overwrite each other. If `change` throws, nothing is saved.
 */
export function updateDb<T>(change: (db: Db) => T): Promise<T> {
  const run = queue.then(async () => {
    const db = await readDb();
    const result = change(db);
    await writeDb(db);
    return result;
  });
  queue = run.catch(() => {});
  return run;
}

/** Newest first. */
export async function getItems(): Promise<Item[]> {
  const { items } = await readDb();
  return [...items].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}
