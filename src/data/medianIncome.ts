// 기준 중위소득(월, 원). 보건복지부 고시, 2026-11-13 보건복지부 기준 중위소득 페이지에서 확인.
// 2027년 값은 2026-07-28 제80차 중앙생활보장위원회 의결분이며 2027-01-01부터 적용된다.
export const MEDIAN_INCOME_SOURCE = {
  label: "보건복지부 기준 중위소득",
  url: "https://www.mohw.go.kr/menu.es?mid=a10708010900",
  reviewedAt: "2026-11-13",
} as const;

export const MEDIAN_INCOME = {
  2021: [1_827_831, 3_088_079, 3_983_950, 4_876_290, 5_757_373, 6_628_603, 7_497_198],
  2022: [1_944_812, 3_260_085, 4_194_701, 5_121_080, 6_024_515, 6_907_004, 7_780_592],
  2023: [2_077_892, 3_456_155, 4_434_816, 5_400_964, 6_330_688, 7_227_981, 8_107_515],
  2024: [2_228_445, 3_682_609, 4_714_657, 5_729_913, 6_695_735, 7_618_369, 8_514_994],
  2025: [2_392_013, 3_932_658, 5_025_353, 6_097_773, 7_108_192, 8_064_805, 8_988_428],
  2026: [2_564_238, 4_199_292, 5_359_036, 6_494_738, 7_556_719, 8_555_952, 9_515_150],
  2027: [2_736_042, 4_480_645, 5_718_091, 6_929_885, 8_063_019, 9_129_201, 10_152_665],
} as const;

export type MedianIncomeYear = keyof typeof MEDIAN_INCOME;
export const MEDIAN_INCOME_YEARS = [2026, 2027] as const;
export const MEDIAN_INCOME_HISTORY_YEARS = [2021, 2022, 2023, 2024, 2025, 2026, 2027] as const;
export const MAX_MEDIAN_HOUSEHOLD = 7;
export const HOUSEHOLD_SIZES = [1, 2, 3, 4, 5, 6, 7] as const;

/** 정부 지원 사업에서 자주 쓰는 기준 중위소득 비율 구간(%). */
export const MEDIAN_INCOME_CUTOFFS = [50, 60, 80, 100, 120, 150, 180, 200] as const;

/** 기초생활보장 급여별 선정기준(기준 중위소득 대비 %). 2026·2027년 동일. */
export const BASIC_LIVELIHOOD_RATES = [
  { key: "living", ko: "생계급여", en: "Living allowance", rate: 32 },
  { key: "medical", ko: "의료급여", en: "Medical aid", rate: 40 },
  { key: "housing", ko: "주거급여", en: "Housing benefit", rate: 48 },
  { key: "education", ko: "교육급여", en: "Education benefit", rate: 50 },
] as const;

export function medianIncome(household: number, year: MedianIncomeYear = 2026) {
  const size = Math.min(MAX_MEDIAN_HOUSEHOLD, Math.max(1, Math.round(household)));
  return MEDIAN_INCOME[year][size - 1];
}

/** 기준 중위소득의 rate% 금액(원 미만 절사, 보건복지부 표기 방식). */
export function medianIncomeAt(household: number, rate: number, year: MedianIncomeYear = 2026) {
  return Math.floor(medianIncome(household, year) * rate / 100);
}

/** 월 소득이 해당 가구원 수 기준 중위소득의 몇 %인지(소수 첫째 자리). */
export function medianIncomeShare(monthlyIncome: number, household: number, year: MedianIncomeYear = 2026) {
  return Math.round((monthlyIncome / medianIncome(household, year)) * 1000) / 10;
}

/** 전년 대비 인상률(%, 소수 둘째 자리). */
export function medianIncomeGrowth(household: number, year: MedianIncomeYear) {
  const previous = (year - 1) as MedianIncomeYear;
  if (!(previous in MEDIAN_INCOME)) return null;
  return Math.round((medianIncome(household, year) / medianIncome(household, previous) - 1) * 10000) / 100;
}

/** 63.2 -> 80 ("중위소득 80% 이하"), 230 -> null (200% 초과). */
export function medianIncomeBand(share: number) {
  return MEDIAN_INCOME_CUTOFFS.find((cutoff) => share <= cutoff) ?? null;
}

export function medianBandLabel(share: number, ko = true) {
  const band = medianIncomeBand(share);
  if (band === null) return ko ? "200% 초과" : "Above 200%";
  return ko ? `${band}% 이하` : `Up to ${band}%`;
}
