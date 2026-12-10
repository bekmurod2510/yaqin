import { DISTRICTS } from "@/lib/constants";
import { PinIcon, SearchIcon } from "./icons";

/**
 * A plain GET form: submitting goes to /search?q=...&district=...
 * "compact" drops the small labels, for use inside the page header.
 */
export function SearchBar({
  q = "",
  district = "",
  compact = false,
  className = "",
}: {
  q?: string;
  district?: string;
  compact?: boolean;
  className?: string;
}) {
  return (
    <form
      action="/search"
      className={`flex items-center rounded-full border border-white/10 bg-page pl-5 pr-2 text-left focus-within:border-action ${
        compact ? "h-[58px]" : "h-[74px]"
      } ${className}`}
    >
      <SearchIcon className="size-6 shrink-0" />
      <label className="ml-3 flex min-w-0 flex-1 flex-col">
        {!compact && (
          <span className="text-xs tracking-[0.15em] text-muted">QIDIRUV</span>
        )}
        <input
          name="q"
          defaultValue={q}
          placeholder="Nimani ijaraga olmoqchisiz?"
          className="w-full bg-transparent text-lg outline-none placeholder:text-muted"
        />
      </label>

      <span className="mx-4 hidden h-9 w-px bg-line sm:block" />
      <PinIcon className="hidden size-6 shrink-0 sm:block" />
      <label className="ml-3 hidden flex-col sm:flex">
        {!compact && (
          <span className="text-xs tracking-[0.15em] text-muted">HUDUD</span>
        )}
        <select
          name="district"
          defaultValue={district}
          className="cursor-pointer bg-transparent text-[17px] font-bold outline-none [&>option]:bg-card"
        >
          <option value="">Toshkent</option>
          {DISTRICTS.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
      </label>

      <button
        type="submit"
        aria-label="Qidirish"
        className={`ml-4 grid shrink-0 cursor-pointer place-items-center rounded-full bg-action-dark text-action hover:bg-action hover:text-page ${
          compact ? "size-[44px]" : "size-[58px]"
        }`}
      >
        <SearchIcon className="size-6" />
      </button>
    </form>
  );
}
