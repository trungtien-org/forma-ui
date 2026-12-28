import { COPY, type Locale } from "../i18n";
import { CatalogExplorer } from "../components/CatalogExplorer";

export function ComponentsSection({ locale }: { locale: Locale }) {
  const t = COPY[locale];
  return (
    <CatalogExplorer
      locale={locale}
      scope="ui"
      title={t.componentsTitle}
      subtitle={t.componentsSubtitle}
    />
  );
}
