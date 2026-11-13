import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { FaqList } from "@/components/FaqList";
import { HomeToolDirectory } from "@/components/HomeToolDirectory";
import { JsonLd } from "@/components/JsonLd";
import { ToolIcon } from "@/components/ToolIcon";
import { HomeQuickSalary } from "@/components/HomeQuickSalary";
import { games, isLocale, siteCopy, tools, type Locale } from "@/data/site";
import { getToolSearchMetadata } from "@/data/toolSeo";
import { guidePath, guideSummaries } from "@/lib/guides";
import { roundManwon, salaryLabel, salaryPath, salaryResult } from "@/lib/salaryPages";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  return pageMetadata({
    locale,
    title: locale === "ko" ? "연봉 실수령액·연말정산 계산기 2026" : "Korea Salary Take-Home & Year-End Tax Calculators 2026",
    description: locale === "ko"
      ? "연봉을 넣으면 2026년 월 실수령액이 바로 나옵니다. 연말정산 환급액, 4대보험, 퇴직금, 주휴수당까지 직장인과 워킹맘에게 필요한 급여·세금 계산을 한곳에서 하세요."
      : "Check 2026 Korean take-home pay instantly, then estimate your year-end tax refund, social insurance, and severance pay.",
    keywords: locale === "ko"
      ? ["연봉 실수령액", "연봉 계산기", "연말정산 계산기", "월급 계산기", "모아툴"]
      : ["Korea salary calculator", "Korea take-home pay", "Korea year-end tax", "MoaTools"],
  });
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const copy = siteCopy[locale];
  const websiteData = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": absoluteUrl("/ko#website"),
      name: "MoaTools",
      alternateName: "모아툴",
      url: absoluteUrl("/ko"),
      inLanguage: ["ko", "en"],
      description: "Free bilingual calculators, browser utilities, and casual web games.",
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${absoluteUrl(`/${locale}`)}#webpage`,
      name: locale === "ko" ? "연봉 실수령액·연말정산 계산기" : "Korea salary and tax calculators",
      description: locale === "ko"
        ? "2026년 기준 연봉 실수령액, 연말정산 환급액, 4대보험, 퇴직금 계산기"
        : "2026 Korean take-home pay, year-end tax refund, social insurance, and severance calculators",
      url: absoluteUrl(`/${locale}`),
      inLanguage: locale,
      isPartOf: { "@id": absoluteUrl("/ko#website") },
      about: { "@id": absoluteUrl("/ko#organization") },
    },
  ];

  const ko = locale === "ko";
  const payrollSlugs = ["year-end-tax-refund", "salary-converter", "four-major-insurance", "severance-pay", "weekly-holiday-pay"];
  const payrollTools = payrollSlugs.map((slug) => tools.find((tool) => tool.slug === slug)).filter((tool) => tool !== undefined);
  const otherTools = tools.filter((tool) => !payrollSlugs.includes(tool.slug));
  const popularSalaries = [3_000, 3_500, 4_000, 4_500, 5_000, 6_000, 7_000, 8_000, 10_000];
  const momGuides = ["맘편한-임신-서비스-신청", "임산부-KTX-SRT-할인-신청-방법30-할인", "신생아-특례-대출-신청방법-조건-금리-한도", "삼성화재-자녀사랑-할인-특약-서비스-신청-방법"]
    .map((slug) => guideSummaries.find((guide) => guide.slug === slug))
    .filter((guide) => guide !== undefined);

  return (
    <>
      <section className="home-hero">
        <div className="site-shell home-hero__inner">
          <div className="home-hero__copy">
            <h1>{ko ? <>이번 달 월급,<br />얼마나 들어올까요?</> : <>How much of your salary<br />actually arrives?</>}</h1>
            <p>{ko
              ? "연봉 실수령액부터 연말정산 환급까지. 직장인과 워킹맘을 위해 2026년 기준으로 계산합니다."
              : "From monthly take-home pay to your year-end tax refund, calculated with 2026 Korean rates."}</p>
            <ul className="home-hero__facts">
              <li>{ko ? "2026년 4대보험 요율 반영" : "2026 social insurance rates"}</li>
              <li>{ko ? "2026년 귀속 연말정산 개정 반영" : "2026 year-end tax changes"}</li>
              <li>{ko ? "입력값은 기기 밖으로 나가지 않아요" : "Inputs never leave your device"}</li>
            </ul>
          </div>
          <HomeQuickSalary locale={locale} />
        </div>
      </section>

      <section className="home-section">
        <div className="site-shell">
          <header className="home-section__head">
            <h2>{ko ? "자주 찾는 연봉" : "Popular salaries"}</h2>
            <Link href={`/${locale}/salary`}>{ko ? "전체 연봉표" : "Full table"}</Link>
          </header>
          <ul className="salary-chips">
            {popularSalaries.map((amount) => {
              const result = salaryResult(amount);
              return (
                <li key={amount}>
                  <Link href={salaryPath(locale, amount)}>
                    <span>{ko ? `연봉 ${salaryLabel(amount, locale)}` : salaryLabel(amount, locale)}</span>
                    <strong>{ko ? `월 ${roundManwon(result.netMonthly)}` : `KRW ${Math.round(result.netMonthly / 1_000).toLocaleString("en-US")}k/mo`}</strong>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="home-section home-section--tinted">
        <div className="site-shell">
          <header className="home-section__head">
            <h2>{ko ? "급여·세금 계산기" : "Pay and tax calculators"}</h2>
            <Link href={`/${locale}/median-income`}>{ko ? "2026·2027 기준 중위소득표" : "Median income tables"}</Link>
          </header>
          <div className="payroll-grid">
            {payrollTools.map((tool, index) => (
              <Link href={`/${locale}/tools/${tool.slug}`} className={`payroll-card${index === 0 ? " payroll-card--feature" : ""}`} key={tool.slug}>
                <ToolIcon name={tool.icon} />
                <span className="payroll-card__copy">
                  <strong>{getToolSearchMetadata(tool.slug, locale).heading}</strong>
                  <span>{tool.short[locale]}</span>
                  {index === 0 ? <em>{ko ? "12월~2월 연말정산 시즌 · 2026년 귀속 개정 반영" : "Season runs December to February"}</em> : null}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {ko && momGuides.length ? (
        <section className="home-section">
          <div className="site-shell">
            <header className="home-section__head">
              <h2>임신·육아 중이라면 챙겨 보세요</h2>
              <Link href="/entry">가이드 전체</Link>
            </header>
            <ul className="guide-cards">
              {momGuides.map((guide) => (
                <li key={guide.slug}>
                  <Link href={guidePath(guide.slug)}>
                    <span className="guide-cards__category">{guide.category}</span>
                    <strong>{guide.title}</strong>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <AdSlot label={ko ? "광고" : "Advertisement"} />

      <section className="home-section" id="tools">
        <div className="site-shell">
          <header className="home-section__head">
            <h2>{ko ? "생활에 필요한 다른 계산기" : "More everyday tools"}</h2>
          </header>
          <HomeToolDirectory items={otherTools} locale={locale} />
        </div>
      </section>

      <section className="home-section" id="games">
        <div className="site-shell">
          <header className="home-section__head">
            <h2>{ko ? "잠깐 쉬어가기" : "Take a short break"}</h2>
          </header>
          <ul className="game-links">
            {games.map((game) => (
              <li key={game.slug}>
                <Link href={`/${locale}/games/${game.slug}`}>
                  <ToolIcon name={game.icon} />
                  <span><strong>{game.title[locale]}</strong><span>{game.short[locale]}</span></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="home-section">
        <div className="site-shell home-faq">
          <h2>{copy.faqTitle}</h2>
          <FaqList items={ko ? [
            ["연봉 실수령액은 어떻게 계산하나요?", "연봉을 12로 나눈 세전 월급에서 국민연금 4.75%, 건강보험 3.595%, 장기요양보험, 고용보험 0.9%와 간이세액표에 따른 소득세, 지방소득세(소득세의 10%)를 뺍니다. 식대 월 20만 원은 비과세라 세금 계산에서 빠집니다."],
            ["계산 결과가 실제 급여명세서와 다를 수 있나요?", "상여금, 회사별 수당, 원천징수 비율(80%·120%) 선택에 따라 달라질 수 있습니다. 소득세는 연말정산에서 최종 확정되니 연말정산 계산기로 환급액도 함께 확인해 보세요."],
            ["입력한 연봉이 저장되나요?", "아니요. 모든 계산은 브라우저 안에서만 이루어지고 서버로 보내지 않습니다."],
          ] as const : copy.homeFaqs} />
        </div>
      </section>
      <JsonLd data={websiteData} />
    </>
  );
}
