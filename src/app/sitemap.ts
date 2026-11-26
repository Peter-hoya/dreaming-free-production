import type { MetadataRoute } from "next";
import { games, locales, tools } from "@/data/site";
import { infoPageOrder } from "@/data/info";
import guideIndex from "@/data/guideIndex.json";
import { MEDIAN_INCOME_SOURCE } from "@/data/medianIncome";
import { guidePath } from "@/lib/guideShared";
import { PAYROLL_REVIEWED_AT, SALARY_TABLE_AMOUNTS } from "@/lib/payroll2026";
import { absoluteUrl } from "@/lib/seo";

export const revalidate = 86400;

function entry(path: string, lastModified?: Date): MetadataRoute.Sitemap[number] {
  return {
    url: absoluteUrl(path),
    ...(lastModified ? { lastModified } : {}),
  };
}

function localizedEntry(
  locale: (typeof locales)[number],
  path: string,
  lastModified?: Date,
): MetadataRoute.Sitemap[number] {
  const suffix = path ? `/${path.replace(/^\//, "")}` : "";
  return {
    ...entry(`/${locale}${suffix}`, lastModified),
    alternates: {
      languages: {
        ko: absoluteUrl(`/ko${suffix}`),
        en: absoluteUrl(`/en${suffix}`),
        "x-default": absoluteUrl(`/ko${suffix}`),
      },
    },
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = [];
  const payrollModified = new Date(PAYROLL_REVIEWED_AT);
  const medianModified = new Date(MEDIAN_INCOME_SOURCE.reviewedAt);
  for (const locale of locales) {
    pages.push(localizedEntry(locale, "", payrollModified));
    pages.push(localizedEntry(locale, "tools", payrollModified));
    for (const tool of tools) {
      pages.push(
        localizedEntry(
          locale,
          `tools/${tool.slug}`,
          tool.reviewedAt ? new Date(tool.reviewedAt) : undefined,
        ),
      );
    }
    pages.push(localizedEntry(locale, "salary", payrollModified));
    pages.push(localizedEntry(locale, "median-income", medianModified));
    for (const amount of SALARY_TABLE_AMOUNTS) {
      pages.push(localizedEntry(locale, `salary/${amount}`, payrollModified));
    }
    for (const game of games) pages.push(localizedEntry(locale, `games/${game.slug}`));
    for (const info of infoPageOrder) pages.push(localizedEntry(locale, info));
  }
  pages.push(entry("/entry"));
  for (const article of guideIndex) {
    pages.push({
      url: absoluteUrl(guidePath(article.slug)),
      lastModified: new Date(article.modifiedAt),
      images: article.heroImage ? [absoluteUrl(article.heroImage.src)] : undefined,
    });
  }
  return pages;
}
