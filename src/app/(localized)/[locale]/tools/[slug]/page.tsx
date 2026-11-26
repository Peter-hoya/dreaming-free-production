import { ArrowUpRight, CaretRight } from "@phosphor-icons/react/dist/ssr";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/AdSlot";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { ToolIcon } from "@/components/ToolIcon";
import { EnglishProWidget } from "@/components/tools/EnglishProWidgets";
import { GlobalToolWidget } from "@/components/tools/GlobalToolWidgets";
import { KoreanToolWidget } from "@/components/tools/KoreanToolWidgets";
import { ToolReferenceTables } from "@/components/tools/ToolReferenceTables";
import { ToolWidget } from "@/components/tools/ToolWidgets";
import { englishProTools } from "@/data/englishProTools";
import { globalTools } from "@/data/globalTools";
import { koreanTools } from "@/data/koreanTools";
import { getTool, isLocale, siteCopy, tools, type Locale } from "@/data/site";
import { getToolSearchMetadata } from "@/data/toolSeo";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

const koreanToolSlugSet = new Set(koreanTools.map((item) => item.slug));
const englishProSlugSet = new Set(englishProTools.map((item) => item.slug));
const globalToolSlugSet = new Set(globalTools.map((item) => item.slug));

export function generateStaticParams() {
  return tools.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const tool = getTool(slug);
  if (!tool) return {};
  const searchMetadata = getToolSearchMetadata(tool.slug, locale);
  return pageMetadata({
    locale,
    title: searchMetadata.title,
    description: searchMetadata.description,
    path: `tools/${tool.slug}`,
    keywords: [...new Set([...searchMetadata.queries, ...tool.keywords[locale]])],
  });
}

export default async function ToolPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;
  const tool = getTool(slug);
  if (!tool) notFound();
  const searchMetadata = getToolSearchMetadata(tool.slug, locale);
  const copy = siteCopy[locale];
  const reviewedAt = tool.reviewedAt ?? "2026-07-21";
  const related = [
    ...tools.filter((candidate) => candidate.slug !== tool.slug && candidate.category === tool.category),
    ...tools.filter((candidate) => candidate.slug !== tool.slug && candidate.category !== tool.category),
  ].slice(0, 3);
  const pageUrl = absoluteUrl(`/${locale}/tools/${tool.slug}`);
  const webPageId = `${pageUrl}#webpage`;
  const applicationId = `${pageUrl}#application`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const description = searchMetadata.description;
  const structuredData: Array<Record<string, unknown>> = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": webPageId,
      name: searchMetadata.heading,
      alternateName: searchMetadata.queries.slice(1),
      description,
      url: pageUrl,
      inLanguage: locale,
      dateModified: reviewedAt,
      isPartOf: { "@type": "WebSite", "@id": absoluteUrl("/ko#website"), name: "Nuvio", url: absoluteUrl(`/${locale}`) },
      breadcrumb: { "@id": breadcrumbId },
      mainEntity: { "@id": applicationId },
      citation: tool.sources?.[locale].map((source) => ({
        "@type": "CreativeWork",
        name: source.label,
        url: source.url,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "@id": applicationId,
      name: searchMetadata.heading,
      alternateName: searchMetadata.queries.slice(1),
      description,
      url: pageUrl,
      inLanguage: locale,
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Web browser",
      browserRequirements: "Requires JavaScript and a modern web browser",
      isAccessibleForFree: true,
      featureList: tool.useCases[locale],
      provider: { "@type": "Organization", "@id": absoluteUrl("/ko#organization"), name: "Nuvio" },
      offers: { "@type": "Offer", price: "0", priceCurrency: locale === "ko" ? "KRW" : "USD" },
      potentialAction: { "@type": "UseAction", target: pageUrl },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": breadcrumbId,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: copy.backHome, item: absoluteUrl(`/${locale}`) },
        { "@type": "ListItem", position: 2, name: copy.allTools, item: absoluteUrl(`/${locale}/tools`) },
        { "@type": "ListItem", position: 3, name: searchMetadata.heading, item: pageUrl },
      ],
    },
  ];

  // FAQPage JSON-LD is intentionally omitted: Google retired FAQ rich results for
  // all sites (2026-05-07) and verify:seo-framework asserts its absence. The
  // visible <details> FAQ below stays as on-page content.

  return (
    <>
      <section className={`site-shell tool-page${tool.layout === "wide" ? " tool-page--wide" : ""}`}>
        <header className="tool-intro">
          <nav className="breadcrumbs" aria-label={locale === "ko" ? "현재 위치" : "Breadcrumb"}>
            <Link href={`/${locale}`}>{copy.backHome}</Link>
            <CaretRight size={12} weight="bold" aria-hidden="true" />
            <Link href={`/${locale}/tools`}>{copy.allTools}</Link>
          </nav>
          <h1>{searchMetadata.heading}</h1>
          <p>{tool.short[locale]}</p>
          <p className="tool-meta">
            <span>{copy.updated} <time dateTime={reviewedAt}>{reviewedAt}</time></span>
            <span>{locale === "ko" ? "입력값은 이 기기에서만 계산됩니다" : "Inputs stay on this device"}</span>
          </p>
        </header>
        {koreanToolSlugSet.has(tool.slug) ? (
          <KoreanToolWidget slug={tool.slug} locale={locale} />
        ) : englishProSlugSet.has(tool.slug) ? (
          <EnglishProWidget slug={tool.slug} locale={locale} />
        ) : globalToolSlugSet.has(tool.slug) ? (
          <GlobalToolWidget slug={tool.slug} locale={locale} />
        ) : (
          <ToolWidget slug={tool.slug} locale={locale} />
        )}
      </section>

      <AdSlot label={locale === "ko" ? "광고" : "Advertisement"} />

      <div className={`site-shell tool-page tool-doc${tool.layout === "wide" ? " tool-page--wide" : ""}`}>
        <section>
          <h2>{locale === "ko" ? "계산 기준" : "Method and assumptions"}</h2>
          <p>{tool.description[locale]}</p>
        </section>
        <ToolReferenceTables slug={tool.slug} locale={locale} />
        <section>
          <h2>{copy.toolGuide}</h2>
          <ol className="tool-doc__steps">
            {tool.guide[locale].map((item) => <li key={item}>{item}</li>)}
          </ol>
        </section>
        <section>
          <h2>{copy.useCases}</h2>
          <ul className="tool-doc__list">
            {tool.useCases[locale].map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>
        {tool.sources?.[locale].length ? (
          <section>
            <h2>{locale === "ko" ? "공식 기준과 참고자료" : "Official references"}</h2>
            <ul className="tool-doc__sources">
              {tool.sources[locale].map((source) => (
                <li key={source.url}>
                  <a href={source.url} target="_blank" rel="noreferrer noopener">
                    {source.label}
                    <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
        <section>
          <h2>{copy.faqTitle}</h2>
          <FaqList items={tool.faqs[locale]} />
        </section>
        <nav className="tool-doc__related" aria-labelledby="related-tools-title">
          <h2 id="related-tools-title">{copy.related}</h2>
          <ul>
            {related.map((relatedTool) => (
              <li key={relatedTool.slug}>
                <Link href={`/${locale}/tools/${relatedTool.slug}`}>
                  <ToolIcon name={relatedTool.icon} />
                  <span>
                    <strong>{getToolSearchMetadata(relatedTool.slug, locale).heading}</strong>
                    <small>{relatedTool.short[locale]}</small>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <JsonLd data={structuredData} />
    </>
  );
}
