import type { MetadataRoute } from "next";
import { games, locales, tools } from "@/data/site";
import { infoPageOrder } from "@/data/info";
import guideIndex from "@/data/guideIndex.json";
import { guidePath } from "@/lib/guideShared";
import { SALARY_TABLE_AMOUNTS } from "@/lib/payroll2026";
import { absoluteUrl } from "@/lib/seo";

export const revalidate = 86400;

function entry(path: string): MetadataRoute.Sitemap[number] {
  return {
    url: absoluteUrl(path),
  };
}

function localizedEntry(
  locale: (typeof locales)[number],
  path: string,
): MetadataRoute.Sitemap[number] {
  const suffix = path ? `/${path.replace(/^\//, "")}` : "";
  return {
    ...entry(`/${locale}${suffix}`),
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
  for (const locale of locales) {
    pages.push(localizedEntry(locale, ""));
    pages.push(localizedEntry(locale, "tools"));
    for (const tool of tools) pages.push(localizedEntry(locale, `tools/${tool.slug}`));
    pages.push(localizedEntry(locale, "salary"));
    pages.push(localizedEntry(locale, "median-income"));
    for (const amount of SALARY_TABLE_AMOUNTS) pages.push(localizedEntry(locale, `salary/${amount}`));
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
