import { catalogEntries } from './module-catalog-data';
import { ModuleCatalogView } from './ModuleCatalogView';

/** Server side: reads the module pages at build time, then hands them to the filterable view. */
export function ModuleCatalog({ lang }: { lang: string }) {
  return <ModuleCatalogView entries={catalogEntries(lang)} lang={lang} />;
}
