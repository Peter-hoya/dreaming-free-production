// 2026년 월급 실수령액 추정 엔진.
// 4대보험은 2026년 근로자 요율로 계산한다(4대보험 계산기와 같은 기준).
// 소득세는 소득세법 시행령 별표 2 간이세액표의 산출 방식(근로소득공제, 기본공제,
// 특별소득공제 등, 연금보험료공제, 근로소득세액공제)을 재현한 추정치다.
// 2026-11-13 검토: 2026년 3월 시행 표는 국민연금 공제를 4.5%로 반영해 만든 것으로
// 보인다(월 400만 원·1인 행이 원 단위로 일치, 1~2인 다른 행은 2% 이내). 3인 이상은
// 표와 월 1만 원 안팎 차이가 날 수 있어 화면에 추정치라고 밝힌다.
import { calculatedTax, earnedIncomeCredit, earnedIncomeDeduction } from "@/lib/yearEndTax2026";

const MAN = 10_000;

export const PAYROLL_REVIEWED_AT = "2026-11-13";
export const DEFAULT_MEAL_ALLOWANCE = 200_000;

export const PAYROLL_RATES = {
  pension: 0.0475,
  pensionBaseMin: 410_000,
  pensionBaseMax: 6_590_000,
  health: 0.03595,
  healthMin: 10_080,
  healthMax: 4_591_740,
  longTermCareOfHealth: 0.9448 / 7.19,
  employment: 0.009,
  /** 간이세액표 산식에 반영된 국민연금 공제율(실제 보험료율과 다름). */
  withholdingTablePension: 0.045,
} as const;

export interface MonthlyInsurance {
  pension: number;
  health: number;
  longTermCare: number;
  employment: number;
  total: number;
}

/** 월 과세 보수(비과세 제외) 기준 근로자 부담 4대보험. 원 단위 미만 절사. */
export function monthlyInsurance(taxableMonthly: number): MonthlyInsurance {
  const base = Math.min(PAYROLL_RATES.pensionBaseMax, Math.max(PAYROLL_RATES.pensionBaseMin, taxableMonthly));
  const pension = Math.floor(base * PAYROLL_RATES.pension / 10) * 10;
  const health = Math.floor(Math.min(PAYROLL_RATES.healthMax, Math.max(PAYROLL_RATES.healthMin, taxableMonthly * PAYROLL_RATES.health)) / 10) * 10;
  const longTermCare = Math.floor(health * PAYROLL_RATES.longTermCareOfHealth / 10) * 10;
  const employment = Math.floor(taxableMonthly * PAYROLL_RATES.employment / 10) * 10;
  return { pension, health, longTermCare, employment, total: pension + health + longTermCare + employment };
}

/** 간이세액표 "특별소득공제 등" 산식. family는 본인 포함 공제대상가족 수. */
function specialDeduction(annual: number, family: number) {
  const [base, rates] = family <= 1
    ? [310 * MAN, [0.04, 0.04, 0.015, 0.005]]
    : family === 2
      ? [360 * MAN, [0.04, 0.04, 0.02, 0.01]]
      : [500 * MAN, [0.07, 0.07, 0.05, 0.03]];
  let deduction: number;
  if (annual <= 3_000 * MAN) deduction = base + annual * rates[0];
  else if (annual <= 4_500 * MAN) deduction = base + annual * rates[1] - (annual - 3_000 * MAN) * 0.05;
  else if (annual <= 7_000 * MAN) deduction = base + annual * rates[2];
  else deduction = base + annual * rates[3];
  if (family >= 3 && annual > 4_000 * MAN) deduction += (annual - 4_000 * MAN) * 0.04;
  return deduction;
}

/** 2026년 3월 개정 간이세액표의 8세 이상 20세 이하 자녀 차감액(월). */
export function childWithholdingReduction(children: number) {
  if (children <= 0) return 0;
  if (children === 1) return 20_830;
  return 45_830 + (children - 2) * 33_330;
}

/**
 * 월 근로소득세(지방소득세 제외) 추정.
 * @param taxableMonthly 비과세를 뺀 월 급여
 * @param family 본인 포함 공제대상가족 수
 * @param children 그중 8세 이상 20세 이하 자녀 수
 */
export function monthlyIncomeTax(taxableMonthly: number, family = 1, children = 0) {
  if (taxableMonthly <= 0) return 0;
  const annual = taxableMonthly * 12;
  const pensionBase = Math.min(PAYROLL_RATES.pensionBaseMax, Math.max(PAYROLL_RATES.pensionBaseMin, taxableMonthly));
  const base = annual - earnedIncomeDeduction(annual)
    - family * 150 * MAN
    - pensionBase * PAYROLL_RATES.withholdingTablePension * 12
    - specialDeduction(annual, family);
  const tax = calculatedTax(Math.max(0, base));
  const annualTax = Math.max(0, tax - earnedIncomeCredit(tax, annual));
  const monthly = annualTax / 12 - childWithholdingReduction(children);
  return Math.max(0, Math.floor(monthly / 10) * 10);
}

export interface TakeHome {
  annualSalary: number;
  grossMonthly: number;
  nonTaxableMonthly: number;
  taxableMonthly: number;
  insurance: MonthlyInsurance;
  incomeTax: number;
  localTax: number;
  totalDeduction: number;
  netMonthly: number;
  netAnnual: number;
}

export function takeHomeFromAnnual(annualSalary: number, options: {
  nonTaxableMonthly?: number;
  family?: number;
  children?: number;
} = {}): TakeHome {
  const grossMonthly = annualSalary / 12;
  const nonTaxableMonthly = Math.min(grossMonthly, Math.max(0, options.nonTaxableMonthly ?? DEFAULT_MEAL_ALLOWANCE));
  const taxableMonthly = grossMonthly - nonTaxableMonthly;
  const insurance = monthlyInsurance(taxableMonthly);
  const incomeTax = monthlyIncomeTax(taxableMonthly, Math.max(1, options.family ?? 1), Math.max(0, options.children ?? 0));
  const localTax = Math.floor(incomeTax * 0.1 / 10) * 10;
  const totalDeduction = insurance.total + incomeTax + localTax;
  const netMonthly = Math.round(grossMonthly - totalDeduction);
  return {
    annualSalary,
    grossMonthly: Math.round(grossMonthly),
    nonTaxableMonthly,
    taxableMonthly: Math.round(taxableMonthly),
    insurance,
    incomeTax,
    localTax,
    totalDeduction,
    netMonthly,
    netAnnual: netMonthly * 12,
  };
}

/** 연봉표 페이지에 쓰는 금액(만원 단위): 2,400만 ~ 1억 원, 100만 원 간격. */
export const SALARY_TABLE_AMOUNTS: readonly number[] = Array.from({ length: (10_000 - 2_400) / 100 + 1 }, (_, index) => 2_400 + index * 100);

export function isSalaryTableAmount(value: number) {
  return SALARY_TABLE_AMOUNTS.includes(value);
}

/** 4,000 -> "4,000만원", 10,000 -> "1억원", 12,500 -> "1억 2,500만원" */
export function formatManwon(amount: number) {
  const eok = Math.floor(amount / 10_000);
  const man = amount % 10_000;
  if (eok && man) return `${eok}억 ${man.toLocaleString("ko-KR")}만원`;
  if (eok) return `${eok}억원`;
  return `${man.toLocaleString("ko-KR")}만원`;
}
