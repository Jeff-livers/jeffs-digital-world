// Every strict list lives here and nowhere else (plan §4.1).
// Stored values are slugs; display names come from label().

export const KINDS = ['website','web-art','app','video','writing','zine','print','cutout','photo','music','game','physical-build','trip','club','campaign'] as const;
export const PLACES = ['san-diego','salida','denver','on-the-road'] as const;
export const RELATIONS = ['made','loved'] as const;
export const STATUSES = ['half-baked','ongoing','resting'] as const;
export const SEASONS = ['spring','summer','fall','winter'] as const;
export const LAYOUTS = ['auto','wall-label','thing-itself','thread','custom'] as const;
export const VISIBILITIES = ['draft','published'] as const;
export const COLLECTION_MODES = ['rule','picks'] as const;
export const RESERVED_SLUGS = ['everything','collections','c','media','404','about','_astro','videos','art','friends']; // last three: old-site redirects (Jeff, 2026-12-15)

export const LABELS: Record<string,string> = {
  'web-art':'web art', 'physical-build':'physical build',
  'san-diego':'San Diego', 'salida':'Salida', 'denver':'Denver', 'on-the-road':'on the road',
  // any value not listed displays as-is
};
export const label = (v: string) => LABELS[v] ?? v;
