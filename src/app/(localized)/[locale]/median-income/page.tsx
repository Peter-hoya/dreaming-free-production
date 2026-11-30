import { CaretRight } from "@phosphor-icons/react/dist/ssr";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/AdSlot";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { MedianIncomeCalculator } from "@/components/MedianIncomeCalculator";
import {
  BASIC_LIVELIHOOD_RATES,
  HOUSEHOLD_SIZES,
  MEDIAN_INCOME_CUTOFFS,
  MEDIAN_INCOME_HISTORY_YEARS,
  MEDIAN_INCOME_SOURCE,
  MEDIAN_INCOME_YEARS,
  medianIncome,
  medianIncomeAt,
  medianIncomeGrowth,
  type MedianIncomeYear,
} from "@/data/medianIncome";
import { isLocale, siteCopy, type Locale } from "@/data/site";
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
    path: "median-income",
    title: locale === "ko" ? "2026·2027 기준 중위소득표 - 가구원 수별·비율별 금액" : "Korea Median Income Standard 2026–2027",
    description: locale === "ko"
      ? `2026년 기준 중위소득 4인 가구 ${won(medianIncome(4, 2026), locale)}, 1인 가구 ${won(medianIncome(1, 2026), locale)}. 2027년 기준과 50~200% 비율별 금액, 생계·의료·주거·교육급여 선정기준을 표로 보고 우리 집이 몇 %인지 계산하세요.`
      : `Korea's 2026 median income standard is ${won(medianIncome(4, 2026), locale)} for four people. See 2027 figures, 50–200% amounts, and basic livelihood thresholds.`,
    keywords: locale === "ko"
      ? ["기준 중위소득", "2026 기준 중위소득", "2027 기준 중위소득", "기준 중위소득 120%", "기준 중위소득 150%", "중위소득 계산기"]
      : ["Korea median income standard", "Korea median income 2026", "Korea basic livelihood threshold"],
  });
}

function RateTable({ year, locale }: { year: MedianIncomeYear; locale: Locale }) {
  const ko = locale === "ko";
  return (
    <div className="data-table-wrap">
      <table className="data-table data-table--wide">
        <thead>
          <tr>
            <th scope="col">{ko ? "비율" : "Share"}</th>
            {HOUSEHOLD_SIZES.map((size) => <th scope="col" className="num" key={size}>{ko ? `${size}인` : size}</th>)}
          </tr>
        </thead>
        <tbody>
          {MEDIAN_INCOME_CUTOFFS.map((rate) => (
            <tr key={rate} className={rate === 100 ? "is-current" : undefined}>
              <th scope="row">{rate}%</th>
              {HOUSEHOLD_SIZES.map((size) => <td className="num" key={size}>{won(medianIncomeAt(size, rate, year), locale)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default async function MedianIncomePage({ params }: Props) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;
  const ko = locale === "ko";
  const copy = siteCopy[locale];
  const pageUrl = absoluteUrl(`/${locale}/median-income`);
  const growth2027 = medianIncomeGrowth(4, 2027);

  const faqs = ko
    ? [
      { question: "기준 중위소득이란 무엇인가요?", answer: "전체 가구를 소득 순으로 줄 세웠을 때 가운데 있는 가구의 소득을 바탕으로 보건복지부가 매년 정해 고시하는 금액입니다. 기초생활보장 급여와 70여 개 복지사업의 대상자를 고르는 기준으로 쓰입니다." },
      { question: "소득인정액은 무엇인가요?", answer: "실제 판정에 쓰는 소득으로, 소득평가액(근로소득 등에서 일부 공제한 금액)에 재산의 소득환산액을 더한 값입니다. 그래서 세전 월급이 기준보다 높아도 공제 후에는 대상이 될 수 있고, 재산이 많으면 월급이 낮아도 대상이 아닐 수 있습니다." },
      { question: "2027년 기준은 언제부터 적용되나요?", answer: `2026년 7월 28일 중앙생활보장위원회에서 의결됐고 2027년 1월 1일부터 적용됩니다. 4인 가구 기준 ${won(medianIncome(4, 2027), locale)}으로 2026년보다 ${growth2027}% 올랐습니다.` },
      { question: "8인 이상 가구는 어떻게 계산하나요?", answer: "보건복지부 고시에 따라 별도로 산정합니다. 정확한 금액은 복지로나 주민센터에서 확인하세요." },
    ]
    : [
      { question: "What is the median income standard?", answer: "An annual figure set by the Ministry of Health and Welfare from the income of the middle household. It defines eligibility for basic livelihood benefits and many welfare programs." },
      { question: "When do the 2027 figures apply?", answer: `From January 1, 2027. The four-person figure rises ${growth2027}% to ${won(medianIncome(4, 2027), locale)}.` },
    ];

  return (
    <>
      <article className="site-shell tool-page tool-page--wide salary-page">
        <header className="tool-intro">
          <nav className="breadcrumbs" aria-label={ko ? "현재 위치" : "Breadcrumb"}>
            <Link href={`/${locale}`}>{copy.backHome}</Link>
            <CaretRight size={12} weight="bold" aria-hidden="true" />
            <Link href={`/${locale}/salary`}>{ko ? "연봉 실수령액 표" : "Salary table"}</Link>
          </nav>
          <h1>{ko ? "2026·2027 기준 중위소득" : "Korea median income standard 2026–2027"}</h1>
          <p>{ko
            ? "정부 지원 사업의 대상인지 가늠할 때 가장 먼저 보는 기준입니다. 가구원 수별 금액과 비율별 금액, 기초생활보장 급여 기준을 정리했습니다."
            : "The benchmark most Korean welfare programs use for eligibility, by household size and percentage."}</p>
          <p className="tool-meta">
            <span>{copy.updated} <time dateTime={MEDIAN_INCOME_SOURCE.reviewedAt}>{MEDIAN_INCOME_SOURCE.reviewedAt}</time></span>
            <span>{ko ? "출처 " : "Source "}<a href={MEDIAN_INCOME_SOURCE.url} target="_blank" rel="noreferrer noopener">{ko ? "보건복지부" : "Ministry of Health and Welfare"}</a></span>
          </p>
        </header>

        <section className="salary-answer" aria-labelledby="median-answer-title">
          <h2 id="median-answer-title" className="sr-only">{ko ? "요약" : "Summary"}</h2>
          <p className="salary-answer__lead">
            {ko ? "2026년 4인 가구 기준 중위소득 (월)" : "2026 median income, four people (monthly)"}
            <strong>{won(medianIncome(4, 2026), locale)}</strong>
          </p>
          <p className="salary-answer__body">
            {ko
              ? `1인 가구는 ${won(medianIncome(1, 2026), locale)}입니다. 2027년에는 ${growth2027}% 올라 4인 가구 ${won(medianIncome(4, 2027), locale)}, 1인 가구 ${won(medianIncome(1, 2027), locale)}이 됩니다.`
              : `${won(medianIncome(1, 2026), locale)} for one person. In 2027 it rises ${growth2027}% to ${won(medianIncome(4, 2027), locale)} for four people.`}
          </p>
        </section>

        <MedianIncomeCalculator locale={locale} />

        <section className="salary-section">
          <h2>{ko ? "가구원 수별 기준 중위소득" : "By household size"}</h2>
          <div className="data-table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th scope="col">{ko ? "가구원 수" : "Household"}</th>
                  {MEDIAN_INCOME_YEARS.map((year) => <th scope="col" className="num" key={year}>{ko ? `${year}년 (월)` : `${year} (monthly)`}</th>)}
                  <th scope="col" className="num">{ko ? "인상률" : "Change"}</th>
                </tr>
              </thead>
              <tbody>
                {HOUSEHOLD_SIZES.map((size) => (
                  <tr key={size}>
                    <th scope="row">{ko ? `${size}인 가구` : size}</th>
                    {MEDIAN_INCOME_YEARS.map((year) => <td className="num" key={year}>{won(medianIncome(size, year), locale)}</td>)}
                    <td className="num">+{medianIncomeGrowth(size, 2027)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {MEDIAN_INCOME_YEARS.map((year) => (
          <section className="salary-section" id={`rates-${year}`} key={year}>
            <h2>{ko ? `${year}년 기준 중위소득 비율별 금액 (50~200%)` : `${year} amounts by percentage`}</h2>
            <p>{ko
              ? `"기준 중위소득 120% 이하"처럼 비율로 대상을 정하는 사업에서 쓰는 월 소득 상한입니다.${year === 2027 ? " 2027년 1월부터 적용됩니다." : ""}`
              : `Monthly income limits for programs defined as a percentage of the standard.${year === 2027 ? " Applies from January 2027." : ""}`}</p>
            <RateTable year={year} locale={locale} />
          </section>
        ))}

        <section className="salary-section">
          <h2>{ko ? "기초생활보장 급여별 선정기준" : "Basic livelihood benefit thresholds"}</h2>
          <p>{ko
            ? "소득인정액이 아래 금액 이하이면 해당 급여를 신청할 수 있습니다. 비율은 2026년과 2027년이 같습니다(생계 32%, 의료 40%, 주거 48%, 교육 50%)."
            : "Households with recognized income at or below these amounts can apply. Rates are the same in 2026 and 2027."}</p>
          {MEDIAN_INCOME_YEARS.map((year) => (
            <div className="data-table-wrap salary-table-gap" key={year}>
              <table className="data-table data-table--wide">
                <caption>{ko ? `${year}년` : year}</caption>
                <thead>
                  <tr>
                    <th scope="col">{ko ? "급여" : "Benefit"}</th>
                    {HOUSEHOLD_SIZES.map((size) => <th scope="col" className="num" key={size}>{ko ? `${size}인` : size}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {BASIC_LIVELIHOOD_RATES.map((benefit) => (
                    <tr key={benefit.key}>
                      <th scope="row">{ko ? benefit.ko : benefit.en} <small>{benefit.rate}%</small></th>
                      {HOUSEHOLD_SIZES.map((size) => <td className="num" key={size}>{won(medianIncomeAt(size, benefit.rate, year as MedianIncomeYear), locale)}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </section>

        <section className="salary-section">
          <h2>{ko ? "연도별 기준 중위소득 추이" : "Trend since 2021"}</h2>
          <div className="data-table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th scope="col">{ko ? "연도" : "Year"}</th>
                  <th scope="col" className="num">{ko ? "1인 가구" : "1 person"}</th>
                  <th scope="col" className="num">{ko ? "4인 가구" : "4 people"}</th>
                  <th scope="col" className="num">{ko ? "4인 인상률" : "4-person change"}</th>
                </tr>
              </thead>
              <tbody>
                {MEDIAN_INCOME_HISTORY_YEARS.map((year) => {
                  const growth = medianIncomeGrowth(4, year);
                  return (
                    <tr key={year}>
                      <th scope="row">{year}</th>
                      <td className="num">{won(medianIncome(1, year), locale)}</td>
                      <td className="num">{won(medianIncome(4, year), locale)}</td>
                      <td className="num">{growth === null ? "—" : `+${growth}%`}</td>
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
          <h2>{ko ? "내 연봉으로 보기" : "Check by salary"}</h2>
          <p>{ko
            ? "연봉별 실수령액 페이지에서도 1~6인 가구 기준 중위소득 대비 비율을 함께 보여 줍니다."
            : "Each salary page also shows the share of the median income standard by household size."}</p>
          <Link className="salary-answer__link" href={`/${locale}/salary`}>{ko ? "2026 연봉 실수령액 표 보기" : "See the salary table"}</Link>
        </section>
      </article>
      <AdSlot label={ko ? "광고" : "Advertisement"} />
      <JsonLd data={[
        {
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${pageUrl}#webpage`,
          name: ko ? "2026·2027 기준 중위소득" : "Korea median income standard 2026–2027",
          url: pageUrl,
          inLanguage: locale,
          dateModified: MEDIAN_INCOME_SOURCE.reviewedAt,
          isPartOf: { "@id": absoluteUrl("/ko#website") },
          breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
          mainEntity: { "@id": `${pageUrl}#dataset` },
          citation: { "@type": "CreativeWork", name: MEDIAN_INCOME_SOURCE.label, url: MEDIAN_INCOME_SOURCE.url },
        },
        {
          "@context": "https://schema.org",
          "@type": "Dataset",
          "@id": `${pageUrl}#dataset`,
          name: ko ? "가구원 수별 기준 중위소득 2021~2027" : "Korea median income standard by household size, 2021–2027",
          description: ko
            ? "대한민국 보건복지부가 매년 고시하는 1인~7인 가구원 수별 월 기준 중위소득(2021~2027년) 데이터와 50%~200% 비율별 금액, 생계·의료·주거·교육급여 등 기초생활보장 선정기준 금액을 정리한 데이터세트입니다."
            : "Monthly Korean median income standard from 2021 to 2027 for 1-to-7-person households published by the Ministry of Health and Welfare, including 50%–200% income thresholds and basic livelihood benefit cutoffs.",
          url: pageUrl,
          inLanguage: locale,
          license: absoluteUrl(`/${locale}/terms`),
          isBasedOn: MEDIAN_INCOME_SOURCE.url,
          creator: {
            "@type": "Organization",
            name: ko ? "보건복지부" : "Ministry of Health and Welfare",
            url: "https://www.mohw.go.kr",
          },
          temporalCoverage: "2021/2027",
          isAccessibleForFree: true,
        },
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "@id": `${pageUrl}#breadcrumb`,
          itemListElement: [
            { "@type": "ListItem", position: 1, name: copy.backHome, item: absoluteUrl(`/${locale}`) },
            { "@type": "ListItem", position: 2, name: ko ? "연봉 실수령액 표" : "Salary table", item: absoluteUrl(`/${locale}/salary`) },
            { "@type": "ListItem", position: 3, name: ko ? "2026·2027 기준 중위소득" : "Median income standard", item: pageUrl },
          ],
        },
      ]} />
    </>
  );
}
