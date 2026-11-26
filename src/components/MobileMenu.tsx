"use client";

import { BookOpenText, ChartBar, Code, FilePdf, List, Receipt, Ruler, SquaresFour, Wallet } from "@phosphor-icons/react";
import { useRef } from "react";
import Link from "next/link";
import { LanguageLink } from "@/components/LanguageLink";
import { siteCopy, type Locale } from "@/data/site";

export function MobileMenu({ locale, showLanguageSwitcher = true }: { locale: Locale; showLanguageSwitcher?: boolean }) {
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const copy = siteCopy[locale];
  const ko = locale === "ko";
  const closeMenu = () => detailsRef.current?.removeAttribute("open");

  return (
    <details ref={detailsRef} className="mobile-menu">
      <summary aria-label={ko ? "메뉴 열기" : "Open menu"}>
        <List size={21} weight="bold" aria-hidden="true" />
      </summary>
      <nav className="mobile-panel" aria-label={ko ? "모바일 메뉴" : "Mobile navigation"}>
        {ko ? (
          <>
            <Link href="/ko/salary" onClick={closeMenu}><Wallet size={18} aria-hidden="true" /> {copy.navSalary}</Link>
            <Link href="/ko/tools/year-end-tax-refund" onClick={closeMenu}><Receipt size={18} aria-hidden="true" /> {copy.navYearEnd}</Link>
            <Link href="/ko/median-income" onClick={closeMenu}><ChartBar size={18} aria-hidden="true" /> {copy.navMedian}</Link>
            <Link href="/ko/tools" onClick={closeMenu}><SquaresFour size={18} aria-hidden="true" /> {copy.navTools}</Link>
            <Link href="/entry" lang="ko" onClick={closeMenu}><BookOpenText size={18} aria-hidden="true" /> {copy.navGuides}</Link>
          </>
        ) : (
          <>
            <Link href="/en/tools" onClick={closeMenu}><SquaresFour size={18} aria-hidden="true" /> All Tools</Link>
            <Link href="/en/tools/pdf-toolkit" onClick={closeMenu}><FilePdf size={18} aria-hidden="true" /> Merge PDF &amp; Image</Link>
            <Link href="/en/tools/loan-calculator" onClick={closeMenu}><Wallet size={18} aria-hidden="true" /> Loan &amp; Finance</Link>
            <Link href="/en/tools/unit-converter" onClick={closeMenu}><Ruler size={18} aria-hidden="true" /> Unit &amp; Time Converters</Link>
            <Link href="/en/tools/json-formatter" onClick={closeMenu}><Code size={18} aria-hidden="true" /> JSON &amp; Dev Tools</Link>
          </>
        )}
        <Link href={`/${locale}/editorial`} onClick={closeMenu}>{copy.navGuide}</Link>
        <Link href={`/${locale}/about`} onClick={closeMenu}>{copy.about}</Link>
        {showLanguageSwitcher ? <LanguageLink locale={locale} onClick={closeMenu} /> : null}
      </nav>
    </details>
  );
}
