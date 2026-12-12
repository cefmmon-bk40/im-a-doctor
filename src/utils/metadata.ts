export interface MetadataSearchParams {
  clinic?: string | string[];
  [key: string]: string | string[] | undefined;
}

export interface PageMetadata {
  title: string;
  description: string;
  openGraph: {
    title: string;
    description: string;
    type: 'website';
  };
}

export const DEFAULT_CLINIC_FALLBACK_NAME = 'Cabinet Médical';
export const DEFAULT_PAGE_TITLE =
  'Prise de Rendez-vous en Ligne — Espace Cabinet Médical';
export const DEFAULT_PAGE_DESCRIPTION =
  'Prenez rendez-vous en 30 secondes auprès de votre clinique privée, cabinet dentaire, dermatologue ou centre laser en Algérie.';

export function extractSearchParamValue(
  value: string | string[] | undefined
): string {
  if (Array.isArray(value)) {
    return (value[0] || '').trim();
  }
  return typeof value === 'string' ? value.trim() : '';
}

export function generateMetadata({
  searchParams,
}: {
  searchParams: MetadataSearchParams;
}): PageMetadata {
  const clinicName = extractSearchParamValue(searchParams?.clinic);
  const title = clinicName
    ? `${clinicName} — Prise de Rendez-vous en Ligne`
    : DEFAULT_PAGE_TITLE;

  return {
    title,
    description: DEFAULT_PAGE_DESCRIPTION,
    openGraph: {
      title,
      description: DEFAULT_PAGE_DESCRIPTION,
      type: 'website',
    },
  };
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function injectHtmlMetadata(
  html: string,
  metadata: PageMetadata
): string {
  const safeTitle = escapeHtml(metadata.title);
  const safeOgTitle = escapeHtml(metadata.openGraph.title);

  let updated = html.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${safeTitle}</title>`
  );

  updated = updated.replace(
    /<meta\s+property=["']og:title["']\s+content=["'][^"']*["']\s*\/?>/i,
    `<meta property="og:title" content="${safeOgTitle}" />`
  );

  return updated;
}
