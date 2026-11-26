import Link from "next/link";
import { AnalyticsConsent } from "@/components/AnalyticsConsent";
import { BrandMark } from "@/components/BrandMark";
import { siteCopy, type Locale } from "@/data/site";

export function SiteFooter({ locale }: { locale: Locale }) {
  const copy = siteCopy[locale];
  const ko = locale === "ko";
  return (
    <footer className="site-footer">
      <div className="site-shell footer-inner">
        <div className="footer-copy">
          <Link href={`/${locale}`} className="brand">
            <BrandMark />
            <span>{copy.brand}</span>
          </Link>
          <p>{copy.footerLine}</p>
        </div>
        <nav className="footer-links" aria-label={ko ? "하단 메뉴" : "Footer navigation"}>
          <Link href={`/${locale}/tools`}>{copy.allTools}</Link>
          <Link href={`/${locale}#games`}>{copy.games}</Link>
          {ko ? <Link href="/entry" lang="ko">{copy.navGuides}</Link> : null}
          <Link href={`/${locale}/about`}>{copy.about}</Link>
          <Link href={`/${locale}/editorial`}>{copy.editorial}</Link>
          <Link href={`/${locale}/privacy`}>{copy.privacy}</Link>
          <Link href={`/${locale}/terms`}>{copy.terms}</Link>
          <Link href={`/${locale}/contact`}>{copy.contact}</Link>
          <AnalyticsConsent locale={locale} />
        </nav>
      </div>
      <div className="site-shell footer-bottom">
        <span>© {new Date().getFullYear()} Nuvio</span>
        <span>{ko ? "브라우저에서 빠르고 안전하게" : "Fast and private in your browser"}</span>
      </div>
    </footer>
  );
}
