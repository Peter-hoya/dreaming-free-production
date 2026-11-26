import Link from "next/link";
import { BrandMark } from "@/components/BrandMark";
import { LanguageLink } from "@/components/LanguageLink";
import { MobileMenu } from "@/components/MobileMenu";
import { siteCopy, type Locale } from "@/data/site";

export function SiteHeader({ locale, showLanguageSwitcher = true }: { locale: Locale; showLanguageSwitcher?: boolean }) {
  const copy = siteCopy[locale];
  const ko = locale === "ko";
  return (
    <header className="site-header">
      <div className="site-shell header-inner">
        <Link href={`/${locale}`} className="brand" aria-label={`${copy.brand} ${ko ? "홈" : "home"}`}>
          <BrandMark />
          <span>{copy.brand}</span>
        </Link>

        <nav className="desktop-nav" aria-label={ko ? "주요 메뉴" : "Primary navigation"}>
          {ko ? (
            <>
              <Link href="/ko/salary">{copy.navSalary}</Link>
              <Link href="/ko/tools/year-end-tax-refund">{copy.navYearEnd}</Link>
              <Link href="/ko/median-income">{copy.navMedian}</Link>
              <Link href="/ko/tools">{copy.navTools}</Link>
              <Link href="/entry" lang="ko">{copy.navGuides}</Link>
            </>
          ) : (
            <>
              <Link href="/en/tools">All Tools</Link>
              <Link href="/en/tools/pdf-toolkit">PDF &amp; Image</Link>
              <Link href="/en/tools/loan-calculator">Finance</Link>
              <Link href="/en/tools/unit-converter">Converters</Link>
              <Link href="/en/tools/json-formatter">Dev &amp; Text</Link>
            </>
          )}
        </nav>

        <div className="header-actions">
          {showLanguageSwitcher ? <LanguageLink locale={locale} /> : null}
          <MobileMenu locale={locale} showLanguageSwitcher={showLanguageSwitcher} />
        </div>
      </div>
    </header>
  );
}
