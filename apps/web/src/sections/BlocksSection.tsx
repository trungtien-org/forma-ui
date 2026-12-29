import { COPY, type Locale } from "../i18n";
import { CatalogExplorer } from "../components/CatalogExplorer";

export function BlocksSection({
  locale,
  onOpenDoc,
  getDocHref,
}: {
  locale: Locale;
  onOpenDoc?: (slug: string) => void;
  getDocHref?: (slug: string) => string;
}) {
  const t = COPY[locale];
  return (
    <CatalogExplorer
      locale={locale}
      scope="blocks"
      title={t.blocksTitle}
      subtitle={t.blocksSubtitle}
      onOpenDoc={onOpenDoc}
      getDocHref={getDocHref}
    />
  );
}
