import Link from "next/link";
import { ToolIcon } from "@/components/ToolIcon";
import { type Locale, type ToolDefinition } from "@/data/site";
import { getToolSearchMetadata } from "@/data/toolSeo";

export function ToolCardGrid({ items, locale }: { items: ToolDefinition[]; locale: Locale }) {
  return (
    <div className="tool-card-grid">
      {items.map((tool) => (
        <Link href={`/${locale}/tools/${tool.slug}`} className="tool-card" key={tool.slug}>
          <ToolIcon name={tool.icon} />
          <div className="tool-card-copy">
            <h3>{getToolSearchMetadata(tool.slug, locale).heading}</h3>
            <p>{tool.short[locale]}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
