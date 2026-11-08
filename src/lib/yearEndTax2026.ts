// 2026년 귀속 근로소득 연말정산 추정 엔진.
// Reviewed 2026-11-08 against the Income Tax Act as amended by Act No. 21548
// (child credit age 9+ for 2026) and Restriction of Special Taxation Act art. 126-2
// (card deduction base limit by number of children). Pending 2026 reform bills are
// intentionally excluded. All amounts are annual KRW.

export type BirthOrder = "none" | "first" | "second" | "thirdPlus";

export interface YearEndTaxInput {
  totalSalary: number;
  prepaidIncomeTax: number;
  hasSpouse: boolean;
  /** 기본공제 대상 20세 이하 자녀 (2006년 이후 출생) */
  children: number;
  /** 자녀세액공제 대상 (2026년 귀속 9세 이상, 2006~2016년생) */
  childCreditChildren: number;
  birthOrder2026: BirthOrder;
  /** 60세 이상 부양 직계존속 */
  parents: number;
  /** 기본공제 대상자 중 70세 이상 */
  seniors70: number;
  /** 기본공제 대상자 중 장애인 */
  disabled: number;
  singleParent: boolean;
  /** null이면 2026년 요율로 추정 */
  nationalPension: number | null;
  /** 건강·장기요양·고용보험 근로자 부담분. null이면 추정 */
  socialInsurance: number | null;
  creditCard: number;
  debitCash: number;
  cultureSports: number;
  traditionalMarket: number;
  publicTransport: number;
  housingSubscription: number;
  insurancePremium: number;
  medical: number;
  education: number;
  donation: number;
  pensionSavings: number;
  irp: number;
  monthlyRent: number;
  marriageCredit: boolean;
}

export interface YearEndTaxResult {
  earnedIncomeDeduction: number;
  earnedIncome: number;
  personalDeduction: number;
  pensionDeduction: number;
  insuranceDeduction: number;
  cardDeduction: number;
  housingSubscriptionDeduction: number;
  taxBase: number;
  calculatedTax: number;
  earnedIncomeCredit: number;
  childCredit: number;
  pensionAccountCredit: number;
  specialCredit: number;
  rentCredit: number;
  marriageCredit: number;
  usedStandardCredit: boolean;
  determinedTax: number;
  localTax: number;
  /** 양수면 추가 납부, 음수면 환급 (소득세 + 지방소득세) */
  balance: number;
}

const MAN = 10_000;

export function earnedIncomeDeduction(salary: number) {
  let deduction: number;
  if (salary <= 500 * MAN) deduction = salary * 0.7;
  else if (salary <= 1_500 * MAN) deduction = 350 * MAN + (salary - 500 * MAN) * 0.4;
  else if (salary <= 4_500 * MAN) deduction = 750 * MAN + (salary - 1_500 * MAN) * 0.15;
  else if (salary <= 10_000 * MAN) deduction = 1_200 * MAN + (salary - 4_500 * MAN) * 0.05;
  else deduction = 1_475 * MAN + (salary - 10_000 * MAN) * 0.02;
  return Math.min(deduction, 2_000 * MAN);
}

const BRACKETS: Array<[limit: number, rate: number, progressive: number]> = [
  [1_400 * MAN, 0.06, 0],
  [5_000 * MAN, 0.15, 126 * MAN],
  [8_800 * MAN, 0.24, 576 * MAN],
  [15_000 * MAN, 0.35, 1_544 * MAN],
  [30_000 * MAN, 0.38, 1_994 * MAN],
  [50_000 * MAN, 0.4, 2_594 * MAN],
  [100_000 * MAN, 0.42, 3_594 * MAN],
  [Infinity, 0.45, 6_594 * MAN],
];

export function calculatedTax(taxBase: number) {
  if (taxBase <= 0) return 0;
  const [, rate, progressive] = BRACKETS.find(([limit]) => taxBase <= limit)!;
  return Math.max(0, taxBase * rate - progressive);
}

export function earnedIncomeCredit(tax: number, salary: number) {
  const credit = tax <= 130 * MAN ? tax * 0.55 : 71.5 * MAN + (tax - 130 * MAN) * 0.3;
  let limit: number;
  if (salary <= 3_300 * MAN) limit = 74 * MAN;
  else if (salary <= 7_000 * MAN) limit = Math.max(66 * MAN, 74 * MAN - (salary - 3_300 * MAN) * 0.008);
  else if (salary <= 12_000 * MAN) limit = Math.max(50 * MAN, 66 * MAN - (salary - 7_000 * MAN) * 0.5);
  else limit = Math.max(20 * MAN, 50 * MAN - (salary - 12_000 * MAN) * 0.5);
  return Math.min(credit, limit);
}

/** 2026년 근로자 요율로 연간 4대보험 근로자 부담분을 추정 (4대보험 계산기와 같은 기준). */
export function estimateSocialInsurance(salary: number) {
  const monthly = salary / 12;
  const pensionBase = Math.min(6_590_000, Math.max(410_000, monthly));
  const pension = pensionBase * 0.0475 * 12;
  const health = Math.min(4_591_740, Math.max(10_080, monthly * 0.03595));
  const longTermCare = health * 0.9448 / 7.19;
  const employment = monthly * 0.009;
  return { pension, others: (health + longTermCare + employment) * 12 };
}

export function childCredit(count: number) {
  if (count <= 0) return 0;
  if (count === 1) return 25 * MAN;
  return 55 * MAN + (count - 2) * 40 * MAN;
}

const BIRTH_CREDIT: Record<BirthOrder, number> = {
  none: 0,
  first: 30 * MAN,
  second: 50 * MAN,
  thirdPlus: 70 * MAN,
};

export function cardDeduction(input: Pick<YearEndTaxInput,
  "totalSalary" | "children" | "creditCard" | "debitCash" | "cultureSports" | "traditionalMarket" | "publicTransport"
>) {
  const salary = input.totalSalary;
  const highEarner = salary > 7_000 * MAN;
  // Over KRW 70M, culture/sports spending is not a separate 30% category.
  const buckets = [
    { amount: input.creditCard + (highEarner ? input.cultureSports : 0), rate: 0.15, extra: false },
    { amount: input.debitCash, rate: 0.3, extra: false },
    { amount: highEarner ? 0 : input.cultureSports, rate: 0.3, extra: true },
    { amount: input.traditionalMarket, rate: 0.4, extra: true },
    { amount: input.publicTransport, rate: 0.4, extra: true },
  ];
  // The 25% minimum spend is absorbed by the lowest-rate spending first.
  let threshold = salary * 0.25;
  let gross = 0;
  let extraEligible = 0;
  for (const bucket of buckets) {
    const absorbed = Math.min(bucket.amount, threshold);
    threshold -= absorbed;
    const deduction = (bucket.amount - absorbed) * bucket.rate;
    gross += deduction;
    if (bucket.extra) extraEligible += deduction;
  }
  const kids = Math.min(2, Math.max(0, input.children));
  const baseLimit = highEarner
    ? [250, 275, 300][kids] * MAN
    : [300, 350, 400][kids] * MAN;
  const extraLimit = (highEarner ? 200 : 300) * MAN;
  const overBase = Math.max(0, gross - baseLimit);
  return Math.min(gross, baseLimit) + Math.min(overBase, extraEligible, extraLimit);
}

function round(value: number) {
  return Math.floor(Math.max(0, value));
}

export function calculateYearEndTax(input: YearEndTaxInput): YearEndTaxResult {
  const salary = input.totalSalary;
  const estimate = estimateSocialInsurance(salary);
  const pensionDeduction = input.nationalPension ?? estimate.pension;
  const insuranceDeduction = input.socialInsurance ?? estimate.others;

  const eiDeduction = earnedIncomeDeduction(salary);
  const earnedIncome = Math.max(0, salary - eiDeduction);

  const dependents = 1 + (input.hasSpouse ? 1 : 0) + input.children + input.parents;
  const personalDeduction = dependents * 150 * MAN
    + input.seniors70 * 100 * MAN
    + input.disabled * 200 * MAN
    + (input.singleParent ? 100 * MAN : 0);

  const housingSubscriptionDeduction = salary <= 7_000 * MAN
    ? Math.min(input.housingSubscription, 300 * MAN) * 0.4
    : 0;
  // Card and housing-subscription deductions share the KRW 25M aggregate cap.
  const card = cardDeduction(input);
  const capped = Math.min(card + housingSubscriptionDeduction, 2_500 * MAN);
  const cardDeductionValue = Math.max(0, capped - housingSubscriptionDeduction);

  const commonCredits = (tax: number) => {
    const eic = earnedIncomeCredit(tax, salary);
    const kids = childCredit(input.childCreditChildren) + BIRTH_CREDIT[input.birthOrder2026];
    const pensionBase = Math.min(Math.min(input.pensionSavings, 600 * MAN) + input.irp, 900 * MAN);
    const pensionCredit = pensionBase * (salary <= 5_500 * MAN ? 0.15 : 0.12);
    const marriage = input.marriageCredit ? 50 * MAN : 0;
    return { eic, kids, pensionCredit, marriage };
  };

  // Itemized: special income deduction (insurance) + special tax credits + rent credit.
  const itemizedBase = Math.max(0, earnedIncome - personalDeduction - pensionDeduction - insuranceDeduction
    - housingSubscriptionDeduction - cardDeductionValue);
  const itemizedTax = calculatedTax(itemizedBase);
  const itemizedCommon = commonCredits(itemizedTax);
  const insuranceCredit = Math.min(input.insurancePremium, 100 * MAN) * 0.12;
  const medicalCredit = Math.max(0, input.medical - salary * 0.03) * 0.15;
  const educationCredit = input.education * 0.15;
  const donationCredit = Math.min(input.donation, 1_000 * MAN) * 0.15
    + Math.max(0, input.donation - 1_000 * MAN) * 0.3;
  const specialCredit = insuranceCredit + medicalCredit + educationCredit + donationCredit;
  const rentRate = salary <= 5_500 * MAN ? 0.17 : salary <= 8_000 * MAN ? 0.15 : 0;
  const rentCredit = Math.min(input.monthlyRent, 1_000 * MAN) * rentRate;
  const itemizedCredits = itemizedCommon.eic + itemizedCommon.kids + itemizedCommon.pensionCredit
    + itemizedCommon.marriage + specialCredit + rentCredit;
  const itemizedDetermined = round(itemizedTax - itemizedCredits);

  // Standard: no special income deduction, special credits, or rent credit; KRW 130,000 instead.
  const standardBase = Math.max(0, earnedIncome - personalDeduction - pensionDeduction
    - housingSubscriptionDeduction - cardDeductionValue);
  const standardTax = calculatedTax(standardBase);
  const standardCommon = commonCredits(standardTax);
  const standardCredits = standardCommon.eic + standardCommon.kids + standardCommon.pensionCredit
    + standardCommon.marriage + 13 * MAN;
  const standardDetermined = round(standardTax - standardCredits);

  const useStandard = standardDetermined < itemizedDetermined;
  const determinedTax = useStandard ? standardDetermined : itemizedDetermined;
  const localTax = Math.floor(determinedTax * 0.1);
  const prepaidLocalTax = Math.floor(input.prepaidIncomeTax * 0.1);
  const common = useStandard ? standardCommon : itemizedCommon;

  return {
    earnedIncomeDeduction: round(eiDeduction),
    earnedIncome: round(earnedIncome),
    personalDeduction,
    pensionDeduction: round(pensionDeduction),
    insuranceDeduction: useStandard ? 0 : round(insuranceDeduction),
    cardDeduction: round(cardDeductionValue),
    housingSubscriptionDeduction: round(housingSubscriptionDeduction),
    taxBase: round(useStandard ? standardBase : itemizedBase),
    calculatedTax: round(useStandard ? standardTax : itemizedTax),
    earnedIncomeCredit: round(common.eic),
    childCredit: round(common.kids),
    pensionAccountCredit: round(common.pensionCredit),
    specialCredit: useStandard ? 13 * MAN : round(specialCredit),
    rentCredit: useStandard ? 0 : round(rentCredit),
    marriageCredit: common.marriage,
    usedStandardCredit: useStandard,
    determinedTax,
    localTax,
    balance: determinedTax + localTax - input.prepaidIncomeTax - prepaidLocalTax,
  };
}
