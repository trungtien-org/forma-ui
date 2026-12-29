import { COPY, type Locale } from "../i18n";
import { CatalogExplorer } from "../components/CatalogExplorer";

export function ComponentsSection({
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
      scope="ui"
      title={t.componentsTitle}
      subtitle={t.componentsSubtitle}
      onOpenDoc={onOpenDoc}
      getDocHref={getDocHref}
    />
  );
}
