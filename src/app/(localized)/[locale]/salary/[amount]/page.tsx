import { CaretRight } from "@phosphor-icons/react/dist/ssr";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/AdSlot";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { medianBandLabel, medianIncome, medianIncomeShare } from "@/data/medianIncome";
import { isLocale, siteCopy, type Locale } from "@/data/site";
import { isSalaryTableAmount, PAYROLL_REVIEWED_AT, SALARY_TABLE_AMOUNTS } from "@/lib/payroll2026";
import {
  HOUSEHOLD_CASES,
  neighborAmounts,
  roundManwon,
  salaryLabel,
  salaryPath,
  salaryResult,
} from "@/lib/salaryPages";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string; amount: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return SALARY_TABLE_AMOUNTS.map((amount) => ({ amount: String(amount) }));
}

function parseAmount(raw: string) {
  const amount = Number(raw);
  return Number.isInteger(amount) && isSalaryTableAmount(amount) ? amount : null;
}

function won(value: number, locale: Locale) {
  return locale === "ko" ? `${Math.round(value).toLocaleString("ko-KR")}원` : `KRW ${Math.round(value).toLocaleString("en-US")}`;
}

/** 실제 검색어("연봉 4000 실수령액", "연봉 1억 실수령액") 매칭용 무콤마 표기 */
function compactKoreanSalary(amount: number) {
  if (amount >= 10_000) {
    const eok = Math.floor(amount / 10_000);
    const rest = amount % 10_000;
    return rest ? `${eok}억 ${rest}` : `${eok}억`;
  }
  return String(amount);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale, amount: rawAmount } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const amount = parseAmount(rawAmount);
  if (!amount) return {};
  const result = salaryResult(amount);
  const label = salaryLabel(amount, locale);
  const compact = compactKoreanSalary(amount);
  return pageMetadata({
    locale,
    path: `salary/${amount}`,
    title: locale === "ko"
      ? `연봉 ${compact} 실수령액 2026 (${label} 세후 월 ${roundManwon(result.netMonthly)})`
      : `${label} Salary in Korea: Take-Home Pay 2026`,
    description: locale === "ko"
      ? `2026년 연봉 ${label}(연봉 ${compact})의 세후 월 실수령액은 약 ${won(result.netMonthly, locale)}입니다. 국민연금·건강보험·고용보험·소득세 공제 내역과 부양가족별 실수령액, 기준 중위소득 비율을 표로 확인하세요.`
      : `A ${label} salary in Korea takes home about ${won(result.netMonthly, locale)} a month in 2026. See the pension, health, employment insurance, and income tax breakdown.`,
    keywords: locale === "ko"
      ? [`연봉 ${compact} 실수령액`, `연봉 ${label} 실수령액`, `연봉 ${compact} 월급`, `연봉 ${label} 월급`, "2026 연봉 실수령액 표"]
      : [`${label} salary Korea`, "Korea take-home pay", "Korean net salary"],
  });
}

export default async function SalaryAmountPage({ params }: Props) {
  const { locale: rawLocale, amount: rawAmount } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;
  const amount = parseAmount(rawAmount);
  if (!amount) notFound();
  const copy = siteCopy[locale];
  const ko = locale === "ko";
  const label = salaryLabel(amount, locale);
  const compact = compactKoreanSalary(amount);
  const result = salaryResult(amount);
  const raise = isSalaryTableAmount(amount + 100) ? salaryResult(amount + 100) : null;
  const raiseGain = raise ? raise.netMonthly - result.netMonthly : 0;
  const deductionShare = result.totalDeduction / result.grossMonthly;
  const households = HOUSEHOLD_CASES.map((household) => ({
    ...household,
    result: salaryResult(amount, { family: household.family, children: household.children }),
  }));
  const neighbors = neighborAmounts(amount);
  const index = SALARY_TABLE_AMOUNTS.indexOf(amount);
  const previous = SALARY_TABLE_AMOUNTS[index - 1];
  const next = SALARY_TABLE_AMOUNTS[index + 1];
  const pageUrl = absoluteUrl(salaryPath(locale, amount));

  const rows = [
    { label: ko ? "국민연금" : "National pension", basis: ko ? "과세 월급의 4.75%" : "4.75% of taxable pay", value: result.insurance.pension },
    { label: ko ? "건강보험" : "Health insurance", basis: ko ? "과세 월급의 3.595%" : "3.595% of taxable pay", value: result.insurance.health },
    { label: ko ? "장기요양보험" : "Long-term care", basis: ko ? "건강보험료의 13.14%" : "13.14% of health premium", value: result.insurance.longTermCare },
    { label: ko ? "고용보험" : "Employment insurance", basis: ko ? "과세 월급의 0.9%" : "0.9% of taxable pay", value: result.insurance.employment },
    { label: ko ? "근로소득세" : "Income tax", basis: ko ? "간이세액표 산식, 1인" : "Withholding table, single", value: result.incomeTax },
    { label: ko ? "지방소득세" : "Local income tax", basis: ko ? "소득세의 10%" : "10% of income tax", value: result.localTax },
  ];

  const faqs = ko
    ? [
      { question: `연봉 ${label}이면 월급은 세전 얼마인가요?`, answer: `퇴직금이 별도인 연봉이라면 12로 나눈 월 ${won(result.grossMonthly, locale)}이 세전 월급입니다. 이 중 식대 20만 원은 비과세라 세금과 4대보험 계산에서 빠집니다.` },
      { question: `연봉 ${label}에서 한 달에 세금과 4대보험은 얼마나 빠지나요?`, answer: `1인 가구 기준 월 ${won(result.totalDeduction, locale)}으로 세전 월급의 ${(deductionShare * 100).toFixed(1)}%입니다. 4대보험이 ${won(result.insurance.total, locale)}, 소득세와 지방소득세가 ${won(result.incomeTax + result.localTax, locale)}입니다.` },
      { question: "부양가족이 있으면 실수령액이 얼마나 늘어나나요?", answer: `배우자를 부양가족으로 올리면 월 ${won(households[1].result.netMonthly - result.netMonthly, locale)}, 8~20세 자녀 2명까지 있으면 월 ${won(households[3].result.netMonthly - result.netMonthly, locale)} 늘어납니다. 원천징수가 줄어드는 것이고 최종 세금은 연말정산에서 확정됩니다.` },
      { question: `연봉 ${label}은 기준 중위소득의 몇 %인가요?`, answer: `세전 월급 ${won(result.grossMonthly, locale)} 기준으로 2026년 1인 가구 기준 중위소득(${won(medianIncome(1), locale)})의 ${medianIncomeShare(result.grossMonthly, 1).toFixed(1)}%, 4인 가구(${won(medianIncome(4), locale)})의 ${medianIncomeShare(result.grossMonthly, 4).toFixed(1)}%입니다. 실제 지원 대상 판정은 가구 전체 소득과 재산으로 하므로 참고용으로 보세요.` },
    ]
    : [
      { question: `What is the gross monthly pay on ${label}?`, answer: `${won(result.grossMonthly, locale)} before deductions, assuming severance is paid separately. KRW 200,000 of it is a non-taxable meal allowance.` },
      { question: "How much is deducted each month?", answer: `${won(result.totalDeduction, locale)} for a single filer, or ${(deductionShare * 100).toFixed(1)}% of gross pay.` },
      { question: "Do dependants change take-home pay?", answer: `Adding a spouse raises monthly take-home by ${won(households[1].result.netMonthly - result.netMonthly, locale)}. Final tax is settled at year-end.` },
    ];

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      name: ko ? `연봉 ${label} 실수령액` : `${label} salary take-home pay`,
      url: pageUrl,
      inLanguage: locale,
      dateModified: PAYROLL_REVIEWED_AT,
      isPartOf: { "@id": absoluteUrl("/ko#website") },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: copy.backHome, item: absoluteUrl(`/${locale}`) },
        { "@type": "ListItem", position: 2, name: ko ? "연봉 실수령액 표" : "Salary table", item: absoluteUrl(salaryPath(locale)) },
        { "@type": "ListItem", position: 3, name: ko ? `연봉 ${label}` : label, item: pageUrl },
      ],
    },
  ];

  return (
    <>
      <article className="site-shell tool-page salary-page">
        <header className="tool-intro">
          <nav className="breadcrumbs" aria-label={ko ? "현재 위치" : "Breadcrumb"}>
            <Link href={`/${locale}`}>{copy.backHome}</Link>
            <CaretRight size={12} weight="bold" aria-hidden="true" />
            <Link href={salaryPath(locale)}>{ko ? "연봉 실수령액 표" : "Salary table"}</Link>
          </nav>
          <h1>{ko ? `연봉 ${label} 실수령액` : `${label} salary: take-home pay`}</h1>
          <p className="tool-meta">
            <span>{copy.updated} <time dateTime={PAYROLL_REVIEWED_AT}>{PAYROLL_REVIEWED_AT}</time></span>
            <span>{ko ? "1인 가구 · 비과세 식대 월 20만 원 기준" : "Single filer · KRW 200,000 meal allowance"}</span>
          </p>
        </header>

        <section className="salary-answer" aria-labelledby="salary-answer-title">
          <h2 id="salary-answer-title" className="sr-only">{ko ? "요약" : "Summary"}</h2>
          <p className="salary-answer__lead">
            {ko ? "한 달에 받는 돈은" : "Monthly take-home"}
            <strong>{won(result.netMonthly, locale)}</strong>
          </p>
          <p className="salary-answer__body">
            {ko
              ? `2026년 연봉 ${label}(연봉 ${compact})은 세전 월급 ${won(result.grossMonthly, locale)}에서 4대보험과 세금 ${won(result.totalDeduction, locale)}(${(deductionShare * 100).toFixed(1)}%)이 빠져, 1년이면 세후 약 ${won(result.netAnnual, locale)}을 받습니다.`
              : `${won(result.totalDeduction, locale)} (${(deductionShare * 100).toFixed(1)}%) comes off a gross ${won(result.grossMonthly, locale)} each month, or ${won(result.netAnnual, locale)} a year.`}
          </p>
          <p className="salary-note" style={{ marginTop: "0.75rem" }}>
            <Link href={`/${locale}/tools/salary-converter`}>
              {ko ? "내 조건(부양가족·비과세)으로 다시 계산하기" : "Recalculate with your own details"}
            </Link>
            {" · "}
            <Link href={`/${locale}/tools/year-end-tax-refund`}>
              {ko ? "2026 연말정산 환급액 미리 계산하기" : "Estimate 2026 year-end tax refund"}
            </Link>
          </p>
        </section>

        <section className="salary-section">
          <h2>{ko ? "월 공제 내역" : "Monthly deductions"}</h2>
          <div className="data-table-wrap">
            <table className="data-table">
              <thead>
                <tr><th scope="col">{ko ? "항목" : "Item"}</th><th scope="col">{ko ? "기준" : "Basis"}</th><th scope="col" className="num">{ko ? "금액" : "Amount"}</th></tr>
              </thead>
              <tbody>
                <tr><th scope="row">{ko ? "세전 월급" : "Gross monthly pay"}</th><td>{ko ? `연봉 ÷ 12` : "Salary ÷ 12"}</td><td className="num">{won(result.grossMonthly, locale)}</td></tr>
                {rows.map((row) => (
                  <tr key={row.label}><th scope="row">{row.label}</th><td>{row.basis}</td><td className="num">−{won(row.value, locale)}</td></tr>
                ))}
              </tbody>
              <tfoot>
                <tr><th scope="row" colSpan={2}>{ko ? "월 실수령액" : "Monthly take-home"}</th><td className="num">{won(result.netMonthly, locale)}</td></tr>
              </tfoot>
            </table>
          </div>
        </section>

        <section className="salary-section">
          <h2>{ko ? "부양가족에 따라 달라지는 실수령액" : "Take-home by household"}</h2>
          <p>{ko ? "부양가족이 많을수록 매달 떼는 소득세가 줄어듭니다. 4대보험은 같습니다." : "More dependants mean less income tax withheld. Social insurance stays the same."}</p>
          <div className="data-table-wrap">
            <table className="data-table">
              <thead>
                <tr><th scope="col">{ko ? "가구" : "Household"}</th><th scope="col" className="num">{ko ? "소득세+지방세" : "Income tax"}</th><th scope="col" className="num">{ko ? "월 실수령액" : "Take-home"}</th></tr>
              </thead>
              <tbody>
                {households.map((household) => (
                  <tr key={household.key}>
                    <th scope="row">{ko ? household.ko : household.en}{household.family >= 3 ? <sup>*</sup> : null}</th>
                    <td className="num">{won(household.result.incomeTax + household.result.localTax, locale)}</td>
                    <td className="num">{won(household.result.netMonthly, locale)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="salary-note">{ko ? "* 자녀는 8~20세 기준입니다. 3인 이상 가구는 실제 간이세액표와 월 1만 원 안팎 차이가 날 수 있습니다." : "* Children aged 8–20. Households of three or more may differ from the official table by about KRW 10,000 a month."}</p>
        </section>

        <section className="salary-section" id="median-income">
          <h2>{ko ? "기준 중위소득과 비교" : "Compared with the median income standard"}</h2>
          <p>{ko
            ? `세전 월급 ${won(result.grossMonthly, locale)}이 가구원 수별 기준 중위소득의 몇 %인지 보여 줍니다. 정부 지원 사업의 소득 기준을 가늠할 때 참고하세요.`
            : `How a gross monthly ${won(result.grossMonthly, locale)} compares with Korea's median income standard by household size.`}</p>
          <div className="data-table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th scope="col">{ko ? "가구원 수" : "Household"}</th>
                  <th scope="col" className="num hide-sm">{ko ? "2026년 기준 중위소득" : "2026 median"}</th>
                  <th scope="col" className="num">{ko ? "2026년" : "2026"}</th>
                  <th scope="col" className="num">{ko ? "2027년" : "2027"}</th>
                </tr>
              </thead>
              <tbody>
                {[1, 2, 3, 4, 5, 6].map((household) => {
                  const share2026 = medianIncomeShare(result.grossMonthly, household, 2026);
                  const share2027 = medianIncomeShare(result.grossMonthly, household, 2027);
                  return (
                    <tr key={household}>
                      <th scope="row">{ko ? `${household}인 가구` : `${household} ${household === 1 ? "person" : "people"}`}</th>
                      <td className="num hide-sm">{won(medianIncome(household, 2026), locale)}</td>
                      <td className="num"><span className="median-share">{share2026.toFixed(1)}%</span><small className="median-band">{medianBandLabel(share2026, ko)}</small></td>
                      <td className="num"><span className="median-share">{share2027.toFixed(1)}%</span><small className="median-band">{medianBandLabel(share2027, ko)}</small></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="salary-note">{ko
            ? "이 급여만 있는 가구를 가정한 참고값입니다. 실제 복지 대상 판정은 가구 전체의 소득인정액(근로소득 공제 후 소득에 재산 환산액을 더한 금액)이나 건강보험료로 하므로 결과가 다를 수 있습니다. 2027년 기준은 2027년 1월부터 적용됩니다."
            : "Assumes this salary is the household's only income. Eligibility is assessed on the household's recognized income including assets, so results can differ. 2027 figures apply from January 2027."}{" "}
            <Link href={`/${locale}/median-income`}>{ko ? "기준 중위소득표 전체 보기" : "Full median income tables"}</Link></p>
        </section>

        {raise ? (
          <section className="salary-section">
            <h2>{ko ? "연봉이 100만 원 오르면" : "If your salary rises by KRW 1M"}</h2>
            <p>
              {ko
                ? `연봉 ${salaryLabel(amount + 100, locale)}이 되면 월 실수령액은 ${won(raiseGain, locale)} 늘어 ${won(raise.netMonthly, locale)}이 됩니다. 인상분의 ${((raiseGain * 12) / 1_000_000 * 100).toFixed(0)}%가 손에 들어오고 나머지는 4대보험과 세금으로 나갑니다.`
                : `At ${salaryLabel(amount + 100, locale)}, monthly take-home rises by ${won(raiseGain, locale)} to ${won(raise.netMonthly, locale)}. You keep ${((raiseGain * 12) / 1_000_000 * 100).toFixed(0)}% of the raise.`}
            </p>
          </section>
        ) : null}

        <section className="salary-section">
          <h2>{ko ? "비슷한 연봉과 비교" : "Nearby salaries"}</h2>
          <div className="data-table-wrap">
            <table className="data-table">
              <thead>
                <tr><th scope="col">{ko ? "연봉" : "Salary"}</th><th scope="col" className="num">{ko ? "월 실수령액" : "Take-home"}</th><th scope="col" className="num">{ko ? "차이" : "Difference"}</th></tr>
              </thead>
              <tbody>
                {neighbors.map((neighbor) => {
                  const neighborResult = salaryResult(neighbor);
                  const diff = neighborResult.netMonthly - result.netMonthly;
                  const current = neighbor === amount;
                  return (
                    <tr key={neighbor} className={current ? "is-current" : undefined} aria-current={current ? "page" : undefined}>
                      <th scope="row">{current ? salaryLabel(neighbor, locale) : <Link href={salaryPath(locale, neighbor)}>{salaryLabel(neighbor, locale)}</Link>}</th>
                      <td className="num">{won(neighborResult.netMonthly, locale)}</td>
                      <td className="num">{current ? "—" : `${diff > 0 ? "+" : "−"}${won(Math.abs(diff), locale)}`}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        <section className="salary-section">
          <h2>{copy.faqTitle}</h2>
          <FaqList items={faqs} />
        </section>

        <section className="salary-section">
          <h2>{ko ? "계산 기준" : "Assumptions"}</h2>
          <p>{ko
            ? "퇴직금이 별도인 연봉을 12개월로 나누고, 식대 월 20만 원을 비과세로 뺐습니다. 국민연금 4.75%(기준소득월액 상한 659만 원), 건강보험 3.595%, 장기요양보험(건강보험료의 13.14%), 고용보험 0.9%는 2026년 근로자 요율입니다. 소득세는 2026년 3월 시행 근로소득 간이세액표 산식으로 추정했고, 지방소득세는 그 10%입니다. 상여금, 원천징수 비율(80%·120%) 선택, 회사별 수당은 반영하지 않았습니다."
            : "Salary is divided by 12 with severance paid separately, and KRW 200,000 a month is treated as a non-taxable meal allowance. Social insurance uses 2026 employee rates. Income tax is estimated from the March 2026 withholding table formula, with local income tax at 10%."}</p>
        </section>

        <nav className="salary-pager" aria-label={ko ? "이전·다음 연봉" : "Previous and next salary"}>
          {previous ? <Link href={salaryPath(locale, previous)}>← {ko ? `연봉 ${salaryLabel(previous, locale)}` : salaryLabel(previous, locale)}</Link> : <span />}
          <Link href={salaryPath(locale)}>{ko ? "전체 연봉표" : "Full table"}</Link>
          {next ? <Link href={salaryPath(locale, next)}>{ko ? `연봉 ${salaryLabel(next, locale)}` : salaryLabel(next, locale)} →</Link> : <span />}
        </nav>
      </article>
      <AdSlot label={ko ? "광고" : "Advertisement"} />
      <JsonLd data={structuredData} />
    </>
  );
}
