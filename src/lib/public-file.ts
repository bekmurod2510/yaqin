import fs from "fs";
import path from "path";

/** True if a file exists under public/, e.g. publicFileExists("/images/hero.jpg"). */
export function publicFileExists(urlPath: string): boolean {
  return fs.existsSync(path.join(process.cwd(), "public", urlPath));
}
