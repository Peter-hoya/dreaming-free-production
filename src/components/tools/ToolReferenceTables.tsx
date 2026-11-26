import Link from "next/link";
import type { Locale } from "@/data/site";
import { salaryLabel, salaryPath, salaryResult } from "@/lib/salaryPages";

function won(value: number, locale: Locale) {
  return locale === "ko"
    ? `${Math.round(value).toLocaleString("ko-KR")}원`
    : `KRW ${Math.round(value).toLocaleString("en-US")}`;
}

const FEATURED_SALARIES = [3_000, 3_500, 4_000, 4_500, 5_000, 6_000, 7_000, 8_000, 10_000] as const;

const INCOME_TAX_BRACKETS = [
  { ko: "1,400만원 이하", en: "Up to KRW 14M", rate: "6%", deductionKo: "—", deductionEn: "—" },
  { ko: "1,400만원 초과 ~ 5,000만원 이하", en: "KRW 14M – 50M", rate: "15%", deductionKo: "126만원", deductionEn: "KRW 1.26M" },
  { ko: "5,000만원 초과 ~ 8,800만원 이하", en: "KRW 50M – 88M", rate: "24%", deductionKo: "576만원", deductionEn: "KRW 5.76M" },
  { ko: "8,800만원 초과 ~ 1억 5,000만원 이하", en: "KRW 88M – 150M", rate: "35%", deductionKo: "1,544만원", deductionEn: "KRW 15.44M" },
  { ko: "1억 5,000만원 초과 ~ 3억원 이하", en: "KRW 150M – 300M", rate: "38%", deductionKo: "1,994만원", deductionEn: "KRW 19.94M" },
  { ko: "3억원 초과 ~ 5억원 이하", en: "KRW 300M – 500M", rate: "40%", deductionKo: "2,594만원", deductionEn: "KRW 25.94M" },
  { ko: "5억원 초과 ~ 10억원 이하", en: "KRW 500M – 1B", rate: "42%", deductionKo: "3,594만원", deductionEn: "KRW 35.94M" },
  { ko: "10억원 초과", en: "Over KRW 1B", rate: "45%", deductionKo: "6,594만원", deductionEn: "KRW 65.94M" },
] as const;

const WEEKLY_HOURS_CASES = [15, 20, 25, 30, 35, 40] as const;
const MINIMUM_WAGE_2026 = 10_320;

const SEVERANCE_MONTHLY_WAGES = [2_500_000, 3_000_000, 3_500_000, 4_000_000, 5_000_000] as const;

export function ToolReferenceTables({ slug, locale }: { slug: string; locale: Locale }) {
  const ko = locale === "ko";

  if (slug === "salary-converter") {
    return (
      <section>
        <h2>{ko ? "2026 주요 연봉별 월 실수령액 조견표" : "2026 Monthly Take-Home Pay Quick Table"}</h2>
        <p>
          {ko
            ? "1인 가구·비과세 식대 월 20만 원 기준 요약표입니다. 연봉을 누르면 부양가족 수별 실수령액과 2026·2027 기준 중위소득 비교표를 자세히 볼 수 있습니다."
            : "Single-filer summary with a KRW 200,000 non-taxable meal allowance. Select a salary for dependant comparisons and median income ratios."}
        </p>
        <div className="data-table-wrap" style={{ marginTop: "1rem" }}>
          <table className="data-table data-table--links">
            <thead>
              <tr>
                <th scope="col">{ko ? "연봉" : "Annual salary"}</th>
                <th scope="col" className="num hide-sm">{ko ? "세전 월급" : "Gross/mo"}</th>
                <th scope="col" className="num hide-sm">{ko ? "4대보험+세금" : "Deductions"}</th>
                <th scope="col" className="num">{ko ? "월 실수령액" : "Net/mo"}</th>
              </tr>
            </thead>
            <tbody>
              {FEATURED_SALARIES.map((amount) => {
                const res = salaryResult(amount);
                return (
                  <tr key={amount}>
                    <th scope="row">
                      <Link href={salaryPath(locale, amount)}>
                        {ko ? `연봉 ${salaryLabel(amount, locale)}` : salaryLabel(amount, locale)}
                      </Link>
                    </th>
                    <td className="num hide-sm">{won(res.grossMonthly, locale)}</td>
                    <td className="num hide-sm">−{won(res.totalDeduction, locale)}</td>
                    <td className="num strong">{won(res.netMonthly, locale)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="salary-note" style={{ marginTop: "0.85rem" }}>
          <Link href={salaryPath(locale)}>{ko ? "2,400만~1억 원 전체 연봉 실수령액 표 보기" : "View full KRW 24M–100M salary table"}</Link>
          {" · "}
          <Link href={`/${locale}/tools/year-end-tax-refund`}>{ko ? "2026 연말정산 환급액 계산기" : "2026 Year-End Tax Calculator"}</Link>
          {" · "}
          <Link href={`/${locale}/median-income`}>{ko ? "2026·2027 기준 중위소득표" : "2026–2027 Median Income Table"}</Link>
        </p>
      </section>
    );
  }

  if (slug === "year-end-tax-refund") {
    return (
      <>
        <section>
          <h2>{ko ? "2026년 귀속 종합소득 과세표준 세율표" : "2026 Korean Income Tax Brackets"}</h2>
          <p>
            {ko
              ? "총급여에서 근로소득공제·인적공제·국민연금·신용카드 등 소득공제를 뺀 과세표준에 아래 기본세율을 적용해 산출세액을 계산합니다(지방소득세 10% 별도)."
              : "Calculated tax applies progressive rates below to your taxable income base after income deductions (excluding 10% local income tax)."}
          </p>
          <div className="data-table-wrap" style={{ marginTop: "1rem" }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th scope="col">{ko ? "과세표준 구간" : "Tax base bracket"}</th>
                  <th scope="col" className="num">{ko ? "세율" : "Rate"}</th>
                  <th scope="col" className="num">{ko ? "누진공제" : "Progressive deduction"}</th>
                </tr>
              </thead>
              <tbody>
                {INCOME_TAX_BRACKETS.map((row) => (
                  <tr key={row.rate}>
                    <th scope="row">{ko ? row.ko : row.en}</th>
                    <td className="num strong">{row.rate}</td>
                    <td className="num">{ko ? row.deductionKo : row.deductionEn}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2>{ko ? "2026년 귀속 핵심 소득·세액공제 요약" : "Key 2026 Deductions & Tax Credits"}</h2>
          <div className="data-table-wrap" style={{ marginTop: "0.75rem" }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th scope="col">{ko ? "항목" : "Item"}</th>
                  <th scope="col">{ko ? "공제율·금액" : "Rate / Credit"}</th>
                  <th scope="col">{ko ? "주요 한도·기준" : "Key limit & threshold"}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">{ko ? "신용·체크카드 등 소득공제" : "Card & cash receipt deduction"}</th>
                  <td>{ko ? "신용 15% · 체크/현금 30% · 전통시장/대중교통 40%" : "Credit 15%, Debit/Cash 30%, Transit/Market 40%"}</td>
                  <td>{ko ? "총급여 25% 초과분 · 자녀 수별 기본한도 250~400만원" : "Over 25% of gross pay; KRW 2.5M–4M base cap by children"}</td>
                </tr>
                <tr>
                  <th scope="row">{ko ? "연금저축·IRP 세액공제" : "Pension savings & IRP credit"}</th>
                  <td>{ko ? "15% (지방세 포함 16.5%) / 5,500만원 초과 시 12% (13.2%)" : "15% (16.5% incl. local) up to KRW 55M; 12% (13.2%) above"}</td>
                  <td>{ko ? "연금저축 연 600만원, IRP 합산 연 900만원" : "Pension savings KRW 6M/yr; combined with IRP KRW 9M/yr"}</td>
                </tr>
                <tr>
                  <th scope="row">{ko ? "자녀세액공제 (2026 개정)" : "Child tax credit (2026 update)"}</th>
                  <td>{ko ? "1명 25만원 · 2명 55만원 · 3명 이상 +1명당 40만원" : "1 child KRW 250k, 2 KRW 550k, +KRW 400k per extra"}</td>
                  <td>{ko ? "기본공제 대상 9세 이상 자녀 (출산·입양 첫째 30만·둘째 50만·셋째+ 70만원 별도)" : "Eligible children aged 9+; separate birth/adoption credit"}</td>
                </tr>
                <tr>
                  <th scope="row">{ko ? "월세 세액공제" : "Monthly rent tax credit"}</th>
                  <td>{ko ? "17% (총급여 5,500만원 이하) / 15% (8,000만원 이하)" : "17% (up to KRW 55M) / 15% (up to KRW 80M)"}</td>
                  <td>{ko ? "무주택 세대 · 연 월세 1,000만원 한도" : "Non-homeowner household; up to KRW 10M annual rent"}</td>
                </tr>
              </tbody>
            </table>
          </div>
          {ko ? (
            <p className="salary-note" style={{ marginTop: "0.85rem" }}>
              함께 확인하기:{" "}
              <Link href="/entry/연말정산-월세-소득공제-조건-및-신청방법">연말정산 월세 세액공제 조건·신청방법</Link>
              {" · "}
              <Link href="/entry/근로장려금-신청-방법-자격-지급일">2026 근로장려금 자격·지급일</Link>
              {" · "}
              <Link href="/ko/salary">2026 연봉 실수령액 표</Link>
            </p>
          ) : (
            <p className="salary-note" style={{ marginTop: "0.85rem" }}>
              <Link href="/en/salary">2026 Korea Salary Take-Home Table</Link>
              {" · "}
              <Link href="/en/tools/salary-converter">Salary Take-Home Calculator</Link>
            </p>
          )}
        </section>
      </>
    );
  }

  if (slug === "four-major-insurance") {
    return (
      <section>
        <h2>{ko ? "2026년 4대보험 근로자·사업주 요율표" : "2026 Korean Social Insurance Contribution Rates"}</h2>
        <div className="data-table-wrap" style={{ marginTop: "0.75rem" }}>
          <table className="data-table">
            <thead>
              <tr>
                <th scope="col">{ko ? "보험 항목" : "Insurance"}</th>
                <th scope="col" className="num">{ko ? "근로자 부담" : "Employee"}</th>
                <th scope="col" className="num">{ko ? "사업주 부담" : "Employer"}</th>
                <th scope="col">{ko ? "2026년 기준 비고" : "2026 Notes"}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">{ko ? "국민연금" : "National Pension"}</th>
                <td className="num strong">4.75%</td>
                <td className="num">4.75%</td>
                <td>{ko ? "총 9.5% · 기준소득월액 하한 41만~상한 659만원" : "9.5% total · Monthly base cap KRW 410k–6.59M"}</td>
              </tr>
              <tr>
                <th scope="row">{ko ? "건강보험" : "Health Insurance"}</th>
                <td className="num strong">3.595%</td>
                <td className="num">3.595%</td>
                <td>{ko ? "총 7.19% · 보수월액 기준" : "7.19% total of taxable monthly pay"}</td>
              </tr>
              <tr>
                <th scope="row">{ko ? "장기요양보험" : "Long-Term Care"}</th>
                <td className="num strong">{ko ? "건강보험료의 13.14%" : "13.14% of health"}</td>
                <td className="num">{ko ? "건강보험료의 13.14%" : "13.14% of health"}</td>
                <td>{ko ? "보수 대비 약 0.4724% (근로자 기준)" : "Approx. 0.4724% of taxable pay (employee)"}</td>
              </tr>
              <tr>
                <th scope="row">{ko ? "고용보험 (실업급여)" : "Employment Insurance"}</th>
                <td className="num strong">0.9%</td>
                <td className="num">{ko ? "0.9% + α" : "0.9% + stability"}</td>
                <td>{ko ? "사업주는 기업 규모별 0.25~0.85% 추가 부담" : "Employer pays +0.25–0.85% by company size"}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="salary-note" style={{ marginTop: "0.85rem" }}>
          <Link href={`/${locale}/salary`}>{ko ? "연봉별 4대보험·소득세 공제 후 실수령액 표 보기" : "See take-home pay table after social insurance"}</Link>
          {" · "}
          <Link href={`/${locale}/tools/salary-converter`}>{ko ? "연봉 실수령액 계산기" : "Salary Take-Home Calculator"}</Link>
        </p>
      </section>
    );
  }

  if (slug === "weekly-holiday-pay") {
    return (
      <section>
        <h2>{ko ? "2026 최저임금(10,320원) 기준 근로시간별 주휴수당 표" : "2026 Minimum Wage (KRW 10,320) Weekly Holiday Pay Table"}</h2>
        <p>
          {ko
            ? "소정근로일을 개근한 주 15시간 이상 근로자의 예상 주휴수당과 주급(기본 주급 + 주휴수당)입니다."
            : "Estimated weekly holiday allowance and total weekly pay at the 2026 minimum wage when all scheduled shifts are worked."}
        </p>
        <div className="data-table-wrap" style={{ marginTop: "1rem" }}>
          <table className="data-table">
            <thead>
              <tr>
                <th scope="col">{ko ? "주 소정근로시간" : "Scheduled hrs/wk"}</th>
                <th scope="col" className="num">{ko ? "주휴 유급시간" : "Paid rest hrs"}</th>
                <th scope="col" className="num">{ko ? "주휴수당" : "Holiday allowance"}</th>
                <th scope="col" className="num">{ko ? "주휴 포함 주급" : "Total weekly pay"}</th>
              </tr>
            </thead>
            <tbody>
              {WEEKLY_HOURS_CASES.map((hours) => {
                const restHours = (hours / 40) * 8;
                const holidayPay = restHours * MINIMUM_WAGE_2026;
                const totalWeekly = hours * MINIMUM_WAGE_2026 + holidayPay;
                return (
                  <tr key={hours}>
                    <th scope="row">{ko ? `주 ${hours}시간` : `${hours} hrs/wk`}</th>
                    <td className="num">{ko ? `${restHours}시간` : `${restHours} hrs`}</td>
                    <td className="num">{won(holidayPay, locale)}</td>
                    <td className="num strong">{won(totalWeekly, locale)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {ko ? (
          <p className="salary-note" style={{ marginTop: "0.85rem" }}>
            주 40시간 근무 시 주휴시간 포함 월 환산 유급시간(209시간) 기준 최저 월급은 <strong>{won(209 * MINIMUM_WAGE_2026, "ko")}</strong>입니다.
          </p>
        ) : null}
      </section>
    );
  }

  if (slug === "severance-pay") {
    return (
      <section>
        <h2>{ko ? "월 평균임금·근속연수별 예상 퇴직금 참고표" : "Estimated Severance Pay by Monthly Wage & Tenure"}</h2>
        <p>
          {ko
            ? "퇴직 전 3개월을 91일(평년 1년 365일 기준)로 단순 가정했을 때 세전 예상 퇴직금입니다. 실제 정산액은 퇴직 직전 3개월의 달력 일수(89~92일)와 상여금·연차수당 포함 여부에 따라 달라집니다."
            : "Approximate pre-tax severance assuming a 91-day three-month window over a 365-day year. Actual payouts depend on exact calendar days and eligible bonuses."}
        </p>
        <div className="data-table-wrap" style={{ marginTop: "1rem" }}>
          <table className="data-table">
            <thead>
              <tr>
                <th scope="col">{ko ? "월 평균임금" : "Monthly wage"}</th>
                <th scope="col" className="num">{ko ? "1년 근속" : "1 year"}</th>
                <th scope="col" className="num">{ko ? "3년 근속" : "3 years"}</th>
                <th scope="col" className="num">{ko ? "5년 근속" : "5 years"}</th>
                <th scope="col" className="num hide-sm">{ko ? "10년 근속" : "10 years"}</th>
              </tr>
            </thead>
            <tbody>
              {SEVERANCE_MONTHLY_WAGES.map((monthly) => {
                const daily = (monthly * 3) / 91;
                const oneYear = daily * 30;
                return (
                  <tr key={monthly}>
                    <th scope="row">{won(monthly, locale)}</th>
                    <td className="num">{won(oneYear, locale)}</td>
                    <td className="num">{won(oneYear * 3, locale)}</td>
                    <td className="num strong">{won(oneYear * 5, locale)}</td>
                    <td className="num hide-sm">{won(oneYear * 10, locale)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    );
  }

  if (slug === "loan-calculator") {
    const samples = [
      { amount: 10_000, years: 5 },
      { amount: 25_000, years: 5 },
      { amount: 50_000, years: 10 },
      { amount: 200_000, years: 30 },
      { amount: 400_000, years: 30 },
    ];
    const monthly = (p: number, apr: number, yr: number) => {
      const r = apr / 100 / 12;
      const n = yr * 12;
      return (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    };
    const usd = (v: number) => `$${Math.round(v).toLocaleString("en-US")}`;
    return (
      <section>
        <h2>{ko ? "금리별 월 상환액 참고표 (원리금균등)" : "Monthly Loan Payment Quick Reference (USD)"}</h2>
        <p>
          {ko
            ? "대표 대출 금액과 기간에 연 5%, 6%, 7% 고정 금리를 적용했을 때 예상 월 납입액입니다."
            : "Estimated monthly principal-and-interest payments across common loan amounts, terms, and fixed APRs."}
        </p>
        <div className="data-table-wrap" style={{ marginTop: "1rem" }}>
          <table className="data-table">
            <thead>
              <tr>
                <th scope="col">{ko ? "대출 금액 · 기간" : "Loan & Term"}</th>
                <th scope="col" className="num">5% APR</th>
                <th scope="col" className="num">6% APR</th>
                <th scope="col" className="num">7% APR</th>
              </tr>
            </thead>
            <tbody>
              {samples.map((item) => (
                <tr key={`${item.amount}-${item.years}`}>
                  <th scope="row">{ko ? `${(item.amount / 1000).toLocaleString("ko-KR")}천 달러 · ${item.years}년` : `${usd(item.amount)} · ${item.years} yr`}</th>
                  <td className="num">{usd(monthly(item.amount, 5, item.years))}/mo</td>
                  <td className="num strong">{usd(monthly(item.amount, 6, item.years))}/mo</td>
                  <td className="num">{usd(monthly(item.amount, 7, item.years))}/mo</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="salary-note" style={{ marginTop: "0.85rem" }}>
          <Link href={`/${locale}/tools/compound-interest`}>{ko ? "복리·적금 계산기" : "Compound Interest Calculator"}</Link>
          {" · "}
          <Link href={`/${locale}/tools/percentage-calculator`}>{ko ? "퍼센트·할인 계산기" : "Percentage Calculator"}</Link>
        </p>
      </section>
    );
  }

  if (slug === "compound-interest") {
    const yearsList = [5, 10, 20, 30];
    const fv = (p: number, rate: number, yr: number) => p * Math.pow(1 + rate / 100, yr);
    const usd = (v: number) => `$${Math.round(v).toLocaleString("en-US")}`;
    return (
      <section>
        <h2>{ko ? "복리 수익률별 자산 성장 예시 ($10,000 기준)" : "How $10,000 Grows with Compound Interest"}</h2>
        <p>
          {ko
            ? "초기 원금 $10,000을 추가 납입 없이 연복리로 운용했을 때 기간·수익률별 미래 가치입니다."
            : "Projected balance of a single $10,000 investment compounded annually with no additional contributions."}
        </p>
        <div className="data-table-wrap" style={{ marginTop: "1rem" }}>
          <table className="data-table">
            <thead>
              <tr>
                <th scope="col">{ko ? "기간" : "Years"}</th>
                <th scope="col" className="num">5% APY</th>
                <th scope="col" className="num">7% APY</th>
                <th scope="col" className="num">10% APY</th>
              </tr>
            </thead>
            <tbody>
              {yearsList.map((yr) => (
                <tr key={yr}>
                  <th scope="row">{ko ? `${yr}년` : `${yr} years`}</th>
                  <td className="num">{usd(fv(10_000, 5, yr))}</td>
                  <td className="num strong">{usd(fv(10_000, 7, yr))}</td>
                  <td className="num">{usd(fv(10_000, 10, yr))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="salary-note" style={{ marginTop: "0.85rem" }}>
          <Link href={`/${locale}/tools/loan-calculator`}>{ko ? "대출 이자 계산기" : "Loan Payment Calculator"}</Link>
          {" · "}
          <Link href={`/${locale}/tools/percentage-calculator`}>{ko ? "퍼센트 증감률 계산기" : "Percentage Change Calculator"}</Link>
        </p>
      </section>
    );
  }

  if (slug === "bmi-calculator") {
    return (
      <section>
        <h2>{ko ? "성인 BMI 참고 구간 (WHO 기준)" : "Adult BMI Categories (CDC & WHO Reference)"}</h2>
        <div className="data-table-wrap" style={{ marginTop: "0.75rem" }}>
          <table className="data-table">
            <thead>
              <tr>
                <th scope="col">{ko ? "구간" : "Category"}</th>
                <th scope="col" className="num">BMI (kg/m²)</th>
                <th scope="col">{ko ? "참고 설명" : "Notes"}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">{ko ? "저체중" : "Underweight"}</th>
                <td className="num">&lt; 18.5</td>
                <td>{ko ? "영양 상태 및 체중 감소 원인 점검 권장" : "Below standard weight range for height"}</td>
              </tr>
              <tr>
                <th scope="row">{ko ? "정상 체중" : "Healthy Weight"}</th>
                <td className="num strong">18.5 – 24.9</td>
                <td>{ko ? "일반 성인 기준 표준 범위 (대한비만학회 23~24.9 과체중)" : "Standard adult reference range"}</td>
              </tr>
              <tr>
                <th scope="row">{ko ? "과체중" : "Overweight"}</th>
                <td className="num">25.0 – 29.9</td>
                <td>{ko ? "근육량·허리둘레와 함께 평가 필요" : "Evaluate alongside waist size and muscle mass"}</td>
              </tr>
              <tr>
                <th scope="row">{ko ? "비만" : "Obesity"}</th>
                <td className="num">≥ 30.0</td>
                <td>{ko ? "의료 전문가와 건강 지표 종합 상담 권장" : "Consult a healthcare professional for screening"}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    );
  }

  if (slug === "unit-converter") {
    return (
      <section>
        <h2>{ko ? "자주 쓰는 미국 단위 ↔ 미터법 변환표" : "Common US Imperial ↔ Metric Conversion Cheat Sheet"}</h2>
        <div className="data-table-wrap" style={{ marginTop: "0.75rem" }}>
          <table className="data-table">
            <thead>
              <tr>
                <th scope="col">{ko ? "분류" : "Measurement"}</th>
                <th scope="col">{ko ? "미국/영국 단위" : "Imperial / US"}</th>
                <th scope="col">{ko ? "미터법 환산" : "Metric Equivalent"}</th>
              </tr>
            </thead>
            <tbody>
              <tr><th scope="row">{ko ? "길이" : "Length"}</th><td>1 inch (in) / 1 foot (ft)</td><td>2.54 cm / 30.48 cm</td></tr>
              <tr><th scope="row">{ko ? "거리" : "Distance"}</th><td>1 mile (mi)</td><td>1.60934 km</td></tr>
              <tr><th scope="row">{ko ? "무게" : "Weight"}</th><td>1 pound (lb) / 1 ounce (oz)</td><td>0.45359 kg / 28.3495 g</td></tr>
              <tr><th scope="row">{ko ? "부피" : "Volume"}</th><td>1 US gallon (gal)</td><td>3.78541 liters (L)</td></tr>
              <tr><th scope="row">{ko ? "온도" : "Temperature"}</th><td>32°F / 68°F / 212°F</td><td>0°C / 20°C / 100°C</td></tr>
            </tbody>
          </table>
        </div>
      </section>
    );
  }

  if (slug === "time-zone-converter") {
    return (
      <section>
        <h2>{ko ? "주요 세계 시간대 UTC 시차 참고표" : "Major World Time Zones & UTC Offsets"}</h2>
        <div className="data-table-wrap" style={{ marginTop: "0.75rem" }}>
          <table className="data-table">
            <thead>
              <tr>
                <th scope="col">{ko ? "시간대" : "Time Zone"}</th>
                <th scope="col">{ko ? "대표 도시" : "Major Cities"}</th>
                <th scope="col" className="num">{ko ? "표준 / 서머타임" : "Standard / DST"}</th>
              </tr>
            </thead>
            <tbody>
              <tr><th scope="row">PT (America/Los_Angeles)</th><td>Los Angeles, San Francisco, Seattle</td><td className="num">UTC−8 / UTC−7</td></tr>
              <tr><th scope="row">ET (America/New_York)</th><td>New York, Toronto, Miami</td><td className="num">UTC−5 / UTC−4</td></tr>
              <tr><th scope="row">GMT / BST (Europe/London)</th><td>London, Dublin</td><td className="num">UTC+0 / UTC+1</td></tr>
              <tr><th scope="row">CET / CEST (Europe/Berlin)</th><td>Paris, Berlin, Madrid</td><td className="num">UTC+1 / UTC+2</td></tr>
              <tr><th scope="row">KST / JST (Asia/Seoul)</th><td>Seoul, Tokyo</td><td className="num">UTC+9 (No DST)</td></tr>
            </tbody>
          </table>
        </div>
      </section>
    );
  }

  if (slug === "image-optimizer") {
    return (
      <section>
        <h2>{ko ? "이미지 형식별(JPG · PNG · WebP) 선택 기준" : "JPG vs PNG vs WebP: Quick Format Guide"}</h2>
        <div className="data-table-wrap" style={{ marginTop: "0.75rem" }}>
          <table className="data-table">
            <thead>
              <tr>
                <th scope="col">{ko ? "형식" : "Format"}</th>
                <th scope="col">{ko ? "추천 용도" : "Best For"}</th>
                <th scope="col">{ko ? "투명 배경" : "Transparency"}</th>
              </tr>
            </thead>
            <tbody>
              <tr><th scope="row">WebP</th><td>{ko ? "웹사이트·블로그 업로드 (최소 용량)" : "Web pages & blogs (smallest file size)"}</td><td>{ko ? "지원" : "Yes"}</td></tr>
              <tr><th scope="row">JPG / JPEG</th><td>{ko ? "인물·풍경 사진, 이메일 첨부" : "Photos, email attachments, universal support"}</td><td>{ko ? "미지원" : "No"}</td></tr>
              <tr><th scope="row">PNG</th><td>{ko ? "로고, UI 스크린샷, 투명 배경" : "Logos, crisp UI screenshots, lossless graphics"}</td><td>{ko ? "지원" : "Yes"}</td></tr>
            </tbody>
          </table>
        </div>
      </section>
    );
  }

  if (slug === "mortgage-calculator") {
    const prices = [300_000, 400_000, 500_000, 750_000];
    const pi = (price: number, apr: number) => {
      const loan = price * 0.8;
      const r = apr / 100 / 12;
      const n = 360;
      return (loan * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    };
    const usd = (v: number) => `$${Math.round(v).toLocaleString("en-US")}`;
    return (
      <section>
        <h2>{ko ? "30년 고정 모기지 원리금 참고표 (계약금 20% 기준)" : "30-Year Fixed Mortgage Reference (20% Down, P&I)"}</h2>
        <div className="data-table-wrap" style={{ marginTop: "0.75rem" }}>
          <table className="data-table">
            <thead>
              <tr>
                <th scope="col">{ko ? "주택 가격" : "Home Price"}</th>
                <th scope="col" className="num">6.0% APR</th>
                <th scope="col" className="num">6.5% APR</th>
                <th scope="col" className="num">7.0% APR</th>
              </tr>
            </thead>
            <tbody>
              {prices.map((p) => (
                <tr key={p}>
                  <th scope="row">{usd(p)}</th>
                  <td className="num">{usd(pi(p, 6.0))}/mo</td>
                  <td className="num strong">{usd(pi(p, 6.5))}/mo</td>
                  <td className="num">{usd(pi(p, 7.0))}/mo</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="salary-note" style={{ marginTop: "0.85rem" }}>
          <Link href={`/${locale}/tools/loan-calculator`}>{ko ? "일반 대출 계산기" : "Loan Payment Calculator"}</Link>
          {" · "}
          <Link href={`/${locale}/tools/hourly-to-salary`}>{ko ? "시급 연봉 환산기" : "Hourly to Salary Calculator"}</Link>
        </p>
      </section>
    );
  }

  if (slug === "hourly-to-salary") {
    const wages = [15, 20, 25, 30, 35, 40, 50, 75];
    const usd = (v: number) => `$${Math.round(v).toLocaleString("en-US")}`;
    return (
      <section>
        <h2>{ko ? "달러 시급별 연봉·격주급 환산표 (주 40시간·52주)" : "Hourly Wage to Annual & Biweekly Pay Table (40 hrs/wk)"}</h2>
        <div className="data-table-wrap" style={{ marginTop: "0.75rem" }}>
          <table className="data-table">
            <thead>
              <tr>
                <th scope="col">{ko ? "시급" : "Hourly"}</th>
                <th scope="col" className="num">{ko ? "격주급 (Biweekly)" : "Biweekly"}</th>
                <th scope="col" className="num">{ko ? "월급" : "Monthly"}</th>
                <th scope="col" className="num">{ko ? "연봉" : "Annual"}</th>
              </tr>
            </thead>
            <tbody>
              {wages.map((w) => {
                const annual = w * 2080;
                return (
                  <tr key={w}>
                    <th scope="row">${w}/hr</th>
                    <td className="num">{usd(annual / 26)}</td>
                    <td className="num">{usd(annual / 12)}</td>
                    <td className="num strong">{usd(annual)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    );
  }

  if (slug === "gpa-calculator") {
    return (
      <section>
        <h2>{ko ? "미국 대학 4.0 GPA 성적 환산표" : "Standard US 4.0 Letter Grade Scale"}</h2>
        <div className="data-table-wrap" style={{ marginTop: "0.75rem" }}>
          <table className="data-table">
            <thead>
              <tr>
                <th scope="col">{ko ? "등급" : "Letter Grade"}</th>
                <th scope="col" className="num">{ko ? "백분율 참고" : "Typical %"}</th>
                <th scope="col" className="num">GPA (4.0)</th>
              </tr>
            </thead>
            <tbody>
              <tr><th scope="row">A / A+</th><td className="num">93–100%</td><td className="num strong">4.0</td></tr>
              <tr><th scope="row">A−</th><td className="num">90–92%</td><td className="num">3.7</td></tr>
              <tr><th scope="row">B+</th><td className="num">87–89%</td><td className="num">3.3</td></tr>
              <tr><th scope="row">B</th><td className="num">83–86%</td><td className="num">3.0</td></tr>
              <tr><th scope="row">B−</th><td className="num">80–82%</td><td className="num">2.7</td></tr>
              <tr><th scope="row">C+ / C / C−</th><td className="num">70–79%</td><td className="num">2.3 / 2.0 / 1.7</td></tr>
              <tr><th scope="row">D+ / D / F</th><td className="num">&lt; 70%</td><td className="num">1.3 / 1.0 / 0.0</td></tr>
            </tbody>
          </table>
        </div>
      </section>
    );
  }

  return null;
}
