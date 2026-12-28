import { COPY, type Locale } from "../i18n";
import { CatalogExplorer } from "../components/CatalogExplorer";

export function BlocksSection({ locale }: { locale: Locale }) {
  const t = COPY[locale];
  return (
    <CatalogExplorer
      locale={locale}
      scope="blocks"
      title={t.blocksTitle}
      subtitle={t.blocksSubtitle}
    />
  );
}
