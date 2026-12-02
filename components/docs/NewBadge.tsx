const LABEL = { en: 'New', fr: 'Nouveau' } as const;
const TITLE = { en: 'New in Nucleus 3.0', fr: 'Nouveau dans Nucleus 3.0' } as const;

export function NewBadge({ lang = 'en' }: { lang?: string }) {
  const l = lang === 'fr' ? 'fr' : 'en';
  return (
    <span className="nucleus-new-badge" title={TITLE[l]}>
      {LABEL[l]}
    </span>
  );
}
