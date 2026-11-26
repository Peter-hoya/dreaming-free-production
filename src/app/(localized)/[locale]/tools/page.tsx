import { ArrowDown } from "@phosphor-icons/react/dist/ssr";
import type { Metadata } from "next";
import { AdSlot } from "@/components/AdSlot";
import { JsonLd } from "@/components/JsonLd";
import { ToolCardGrid } from "@/components/ToolCardGrid";
import { ToolSearch } from "@/components/ToolSearch";
import { globalTools } from "@/data/globalTools";
import { koreanTools } from "@/data/koreanTools";
import { coreTools, isLocale, tools, type Locale } from "@/data/site";
import { getToolSearchMetadata } from "@/data/toolSeo";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

const directoryCopy = {
  ko: {
    title: "무료 온라인 계산기와 도구 모음",
    description: "4대보험 계산기, 연봉·퇴직금·대출 계산기부터 PDF, 이미지, 모기지, 개발, 글쓰기 도구까지 41개 무료 도구를 바로 사용하세요.",
    eyebrow: "모든 도구",
    action: "도구 목록 보기",
    coreTitle: "매일 쓰는 계산기와 변환기",
    coreBody: "나이, 퍼센트, 날짜, 단위, 금융, 이미지와 글쓰기처럼 일상에서 반복해서 찾는 도구입니다.",
    koreaTitle: "한국 생활 계산기",
    koreaBody: "4대보험, 연봉, 퇴직금, 주휴수당과 부동산처럼 한국 기준과 최신 요율이 중요한 계산을 모았습니다.",
    globalTitle: "업무와 학습을 위한 글로벌 도구",
    globalBody: "PDF, 시간대, JSON, UUID, 포모도로와 타자 테스트를 브라우저에서 빠르게 처리합니다.",
  },
  en: {
    title: "All Free Online Calculators & Browser Tools",
    description: "Use 41 fast, private browser tools for finance, mortgage, PDFs, image compression, unit and time zone conversion, writing, and developer workflows — no uploads or sign-up.",
    eyebrow: "All tools",
    action: "Browse every tool",
    coreTitle: "Everyday Calculators & Finance",
    coreBody: "Loan payments, compound interest, percentages, unit conversions, image compression, word counts, QR codes, and secure passwords.",
    globalTitle: "PDF, Time Zone & Developer Tools",
    globalBody: "Merge and split PDFs locally, convert world time zones with DST, validate JSON, generate UUIDs, calculate BMI, and test typing speed.",
    koreaTitle: "Living & Working in Korea (Expat Calculators)",
    koreaBody: "Reference calculators for Korean take-home pay, year-end tax settlement, social insurance, severance pay, pyeong, and Seoul brokerage fees.",
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const copy = directoryCopy[locale];
  return pageMetadata({
    locale,
    title: copy.title,
    description: copy.description,
    path: "tools",
    keywords: locale === "ko"
      ? ["무료 온라인 계산기", "계산기 모음", "4대보험 계산기", "온라인 도구"]
      : ["free online calculators", "browser tools", "merge PDF online", "image compressor", "loan calculator"],
  });
}

export default async function ToolDirectoryPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const copy = directoryCopy[locale];
  const canonical = absoluteUrl(`/${locale}/tools`);
  const orderedTools = locale === "en" ? [...coreTools, ...globalTools, ...koreanTools] : tools;
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": `${canonical}#webpage`,
      url: canonical,
      name: copy.title,
      description: copy.description,
      inLanguage: locale,
      isPartOf: { "@type": "WebSite", "@id": absoluteUrl("/ko#website") },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: orderedTools.length,
        itemListElement: orderedTools.map((tool, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: getToolSearchMetadata(tool.slug, locale).heading,
          url: absoluteUrl(`/${locale}/tools/${tool.slug}`),
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${canonical}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: locale === "ko" ? "Nuvio 홈" : "Nuvio home", item: absoluteUrl(`/${locale}`) },
        { "@type": "ListItem", position: 2, name: copy.eyebrow, item: canonical },
      ],
    },
  ];

  const sections = locale === "en"
    ? [
        { kicker: "ESSENTIALS", title: copy.coreTitle, body: copy.coreBody, items: coreTools, toned: false },
        { kicker: "WORK & DEV", title: copy.globalTitle, body: copy.globalBody, items: globalTools, toned: true },
        { kicker: "KOREA EXPAT", title: copy.koreaTitle, body: copy.koreaBody, items: koreanTools, toned: false },
      ]
    : [
        { kicker: "KOREA", title: copy.koreaTitle, body: copy.koreaBody, items: koreanTools, toned: false },
        { kicker: "DAILY", title: copy.coreTitle, body: copy.coreBody, items: coreTools, toned: true },
        { kicker: "GLOBAL", title: copy.globalTitle, body: copy.globalBody, items: globalTools, toned: false },
      ];

  return (
    <>
      <section className="site-shell hero">
        <div className="hero-copy">
          <p className="eyebrow">{copy.eyebrow}</p>
          <h1>{copy.title}</h1>
          <p>{copy.description}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#tool-directory">
              {copy.action}
              <ArrowDown size={18} weight="bold" aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="search-stage" aria-label={locale === "ko" ? "전체 도구 검색" : "Search all tools"}>
          <ToolSearch locale={locale} />
        </div>
      </section>

      <AdSlot label={locale === "ko" ? "광고" : "Advertisement"} />

      <div id="tool-directory">
        {sections.map((section) => (
          <section className={`section${section.toned ? " section-toned" : ""}`} key={section.kicker}>
            <div className="site-shell">
              <header className="section-heading">
                <p className="section-kicker">{section.kicker}</p>
                <h2>{section.title}</h2>
                <p>{section.body}</p>
              </header>
              <ToolCardGrid items={section.items} locale={locale} />
            </div>
          </section>
        ))}
      </div>
      <JsonLd data={structuredData} />
    </>
  );
}
