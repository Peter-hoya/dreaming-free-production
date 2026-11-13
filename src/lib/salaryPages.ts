import type { Locale } from "@/data/site";
import { formatManwon, SALARY_TABLE_AMOUNTS, takeHomeFromAnnual, type TakeHome } from "@/lib/payroll2026";

const MAN = 10_000;

export function salaryPath(locale: Locale, amount?: number) {
  return amount ? `/${locale}/salary/${amount}` : `/${locale}/salary`;
}

export function salaryLabel(amount: number, locale: Locale) {
  return locale === "ko" ? formatManwon(amount) : `KRW ${(amount / 100).toLocaleString("en-US", { maximumFractionDigits: 1 })}M`;
}

export function salaryResult(amount: number, options?: Parameters<typeof takeHomeFromAnnual>[1]): TakeHome {
  return takeHomeFromAnnual(amount * MAN, options);
}

/** 245만 3,210원 -> "약 245만원" 형태의 짧은 표기 */
export function roundManwon(won: number) {
  return `${Math.round(won / MAN).toLocaleString("ko-KR")}만원`;
}

export const HOUSEHOLD_CASES = [
  { key: "single", family: 1, children: 0, ko: "1인 (본인)", en: "Single" },
  { key: "couple", family: 2, children: 0, ko: "2인 (배우자)", en: "With spouse" },
  { key: "oneChild", family: 3, children: 1, ko: "3인 (자녀 1명)", en: "Spouse + 1 child" },
  { key: "twoChildren", family: 4, children: 2, ko: "4인 (자녀 2명)", en: "Spouse + 2 children" },
] as const;

export function neighborAmounts(amount: number, span = 3) {
  const index = SALARY_TABLE_AMOUNTS.indexOf(amount);
  const start = Math.max(0, index - span);
  return SALARY_TABLE_AMOUNTS.slice(start, Math.min(SALARY_TABLE_AMOUNTS.length, index + span + 1));
}

export function salaryBands() {
  const bands = new Map<number, number[]>();
  for (const amount of SALARY_TABLE_AMOUNTS) {
    const band = Math.floor(amount / 1_000) * 1_000;
    bands.set(band, [...(bands.get(band) ?? []), amount]);
  }
  return [...bands.entries()];
}

export function bandLabel(band: number, locale: Locale) {
  if (locale === "en") return `KRW ${band / 100}M range`;
  return band >= 10_000 ? "1억원" : `${band / 1_000}천만원대`;
}
