import { CaretRight } from "@phosphor-icons/react/dist/ssr";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/AdSlot";
import { JsonLd } from "@/components/JsonLd";
import { medianIncome } from "@/data/medianIncome";
import { isLocale, siteCopy, type Locale } from "@/data/site";
import { PAYROLL_REVIEWED_AT, SALARY_TABLE_AMOUNTS } from "@/lib/payroll2026";
import { bandLabel, salaryBands, salaryLabel, salaryPath, salaryResult } from "@/lib/salaryPages";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

function won(value: number, locale: Locale) {
  return locale === "ko" ? `${Math.round(value).toLocaleString("ko-KR")}원` : `KRW ${Math.round(value).toLocaleString("en-US")}`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  return pageMetadata({
    locale,
    path: "salary",
    title: locale === "ko" ? "2026 연봉 실수령액 표 - 연봉 2,400만원~1억원 월급" : "Korea Salary Take-Home Table 2026",
    description: locale === "ko"
      ? "연봉 2,400만 원부터 1억 원까지 100만 원 단위로 2026년 월 실수령액, 4대보험, 소득세 공제액을 한 표에서 비교하세요. 금액을 누르면 공제 내역, 부양가족별 실수령액, 기준 중위소득 대비 비율을 볼 수 있습니다."
      : "Compare 2026 Korean monthly take-home pay for salaries from KRW 24M to KRW 100M, with social insurance and income tax deductions.",
    keywords: locale === "ko" ? ["연봉 실수령액 표", "2026 연봉 실수령액", "연봉표", "세후 월급 표", "2026 기준 중위소득", "2027 기준 중위소득"] : ["Korea salary table", "Korean take-home pay table"],
  });
}

export default async function SalaryHubPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;
  const ko = locale === "ko";
  const copy = siteCopy[locale];
  const bands = salaryBands();
  const pageUrl = absoluteUrl(salaryPath(locale));

  return (
    <>
      <article className="site-shell tool-page salary-page">
        <header className="tool-intro">
          <nav className="breadcrumbs" aria-label={ko ? "현재 위치" : "Breadcrumb"}>
            <Link href={`/${locale}`}>{copy.backHome}</Link>
            <CaretRight size={12} weight="bold" aria-hidden="true" />
            <Link href={`/${locale}/tools`}>{copy.allTools}</Link>
          </nav>
          <h1>{ko ? "2026 연봉 실수령액 표" : "Korea salary take-home table 2026"}</h1>
          <p>{ko
            ? "연봉에서 4대보험과 소득세를 빼고 매달 통장에 들어오는 금액입니다. 1인 가구, 식대 월 20만 원 비과세 기준이며, 금액을 누르면 공제 내역과 부양가족별 실수령액을 볼 수 있습니다."
            : "What lands in your account each month after social insurance and income tax. Single filer with a KRW 200,000 meal allowance; select a salary for the full breakdown."}</p>
          <p className="tool-meta">
            <span>{copy.updated} <time dateTime={PAYROLL_REVIEWED_AT}>{PAYROLL_REVIEWED_AT}</time></span>
            <span><Link href={`/${locale}/tools/salary-converter`}>{ko ? "내 조건으로 계산하기" : "Calculate your own"}</Link></span>
          </p>
        </header>

        <nav className="salary-bands" aria-label={ko ? "연봉 구간 바로가기" : "Jump to range"}>
          {bands.map(([band]) => <a key={band} href={`#band-${band}`}>{bandLabel(band, locale)}</a>)}
          <Link href={`/${locale}/median-income`}>{ko ? "기준 중위소득표" : "Median income"}</Link>
        </nav>

        {bands.map(([band, amounts]) => (
          <section className="salary-section" id={`band-${band}`} key={band}>
            <h2>{bandLabel(band, locale)}</h2>
            <div className="data-table-wrap">
              <table className="data-table data-table--links">
                <thead>
                  <tr>
                    <th scope="col">{ko ? "연봉" : "Salary"}</th>
                    <th scope="col" className="num hide-sm">{ko ? "세전 월급" : "Gross"}</th>
                    <th scope="col" className="num hide-sm">{ko ? "공제 합계" : "Deductions"}</th>
                    <th scope="col" className="num">{ko ? "월 실수령액" : "Take-home"}</th>
                  </tr>
                </thead>
                <tbody>
                  {amounts.map((amount) => {
                    const result = salaryResult(amount);
                    return (
                      <tr key={amount}>
                        <th scope="row"><Link href={salaryPath(locale, amount)}>{salaryLabel(amount, locale)}</Link></th>
                        <td className="num hide-sm">{won(result.grossMonthly, locale)}</td>
                        <td className="num hide-sm">−{won(result.totalDeduction, locale)}</td>
                        <td className="num strong">{won(result.netMonthly, locale)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        ))}

        <section className="salary-section" id="median-income">
          <h2>{ko ? "기준 중위소득이 궁금하다면" : "Looking for the median income standard?"}</h2>
          <p>{ko
            ? `2026년 4인 가구 기준 중위소득은 ${won(medianIncome(4, 2026), locale)}, 1인 가구는 ${won(medianIncome(1, 2026), locale)}입니다. 가구원 수별·비율별(50~200%) 금액과 2027년 기준, 기초생활보장 급여 기준은 전용 페이지에 정리했습니다.`
            : `The 2026 standard is ${won(medianIncome(4, 2026), locale)} for four people. Full tables by household size and percentage are on a dedicated page.`}</p>
          <Link className="salary-answer__link" href={`/${locale}/median-income`}>{ko ? "2026·2027 기준 중위소득표 보기" : "See the median income tables"}</Link>
        </section>

        <section className="salary-section">
          <h2>{ko ? "표 읽는 법" : "How to read the table"}</h2>
          <p>{ko
            ? "연봉은 퇴직금을 뺀 금액입니다. 국민연금 4.75%, 건강보험 3.595%, 장기요양보험, 고용보험 0.9%는 2026년 근로자 요율이고, 소득세는 2026년 3월 시행 간이세액표 산식으로 추정했습니다. 부양가족이 있거나 비과세 수당이 다르면 연봉 실수령액 계산기에서 직접 넣어 보세요."
            : "Salaries exclude severance. Social insurance uses 2026 employee rates and income tax follows the March 2026 withholding table formula. Use the calculator for other household sizes or allowances."}</p>
        </section>
      </article>
      <AdSlot label={ko ? "광고" : "Advertisement"} />
      <JsonLd data={[{
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "@id": `${pageUrl}#collection`,
        name: ko ? "2026 연봉 실수령액 표" : "Korea salary take-home table 2026",
        url: pageUrl,
        inLanguage: locale,
        dateModified: PAYROLL_REVIEWED_AT,
        isPartOf: { "@id": absoluteUrl("/ko#website") },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: SALARY_TABLE_AMOUNTS.length,
          itemListElement: SALARY_TABLE_AMOUNTS.map((amount, index) => ({
            "@type": "ListItem",
            position: index + 1,
            url: absoluteUrl(salaryPath(locale, amount)),
            name: ko ? `연봉 ${salaryLabel(amount, locale)} 실수령액` : `${salaryLabel(amount, locale)} take-home`,
          })),
        },
      }]} />
    </>
  );
}
