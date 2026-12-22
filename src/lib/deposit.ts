export const MAX_SLIP_BYTES = 5 * 1024 * 1024;
export const SLIP_TYPES = ["image/jpeg", "image/png"];

export const BANKS = ["AYA Bank", "KBZ Bank", "CB Bank", "Yoma Bank", "MAB Bank", "AGD Bank"];

export const DEPOSIT_ACCOUNT = {
  bank: "AYA Bank",
  tagline: "Your Trusted Bank",
  name: "Trading Platform Co., Ltd.",
  number: "1234 5678 9012",
};

/** Returns an error message, or null when the slip is acceptable (JPG/PNG, max 5MB). */
export function validateSlip(file: { type: string; size: number }): string | null {
  if (!SLIP_TYPES.includes(file.type)) return "Only JPG or PNG files are allowed.";
  if (file.size > MAX_SLIP_BYTES) return "File is too large. Max size is 5MB.";
  return null;
}

/** Returns an error message, or null when the amount is a positive number. */
export function validateAmount(raw: string): string | null {
  const value = Number(raw.replace(/,/g, "").trim());
  if (!raw.trim() || !Number.isFinite(value) || value <= 0) return "Please enter a valid amount.";
  return null;
}
