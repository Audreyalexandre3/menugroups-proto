// mode: angular · design-agogo · DS: @agorapulse/ui-components 20.4.30
// Data model + deterministic fake "AI" grouping. Ported from the Next.js prototype.

export type Network = 'facebook' | 'instagram' | 'linkedin' | 'pinterest' | 'tiktok';

export interface Profile {
  id: string;
  name: string;
  handle: string;
  network: Network;
  region: string; // super-region used by the "region" grouping
  isNew: boolean;
}

export type SortBy = 'name' | 'brand' | 'region';

export interface Group {
  id: string;
  name: string;
  profileIds: string[];
}

export const profiles: Profile[] = [
  { id: 'p1', name: 'MaxiZoo Pays-Basque', handle: '@maxizoopaca', network: 'linkedin', region: 'Sud-Ouest', isNew: true },
  { id: 'p2', name: 'MaxiZoo Auvergne-Rhône-Alpes', handle: '@maxizoopaca', network: 'linkedin', region: 'Sud-Est', isNew: true },
  { id: 'p3', name: 'MaxiZoo Normandie', handle: '@maxizoopaca', network: 'linkedin', region: 'Nord-Ouest', isNew: true },
  { id: 'p4', name: 'MaxiZoo Hauts-de-France', handle: '@maxizoopaca', network: 'linkedin', region: 'Nord-Ouest', isNew: true },
  { id: 'p5', name: 'MaxiZoo Pays de la Loire', handle: '@maxizoopaca', network: 'linkedin', region: 'Nord-Ouest', isNew: true },
  { id: 'p6', name: 'MaxiZoo Nouvelle-Aquitaine', handle: '@maxizoopaca', network: 'linkedin', region: 'Sud-Ouest', isNew: true },
  { id: 'p7', name: 'MaxiZoo Occitanie', handle: '@maxizoopaca', network: 'linkedin', region: 'Sud-Ouest', isNew: true },
  { id: 'p8', name: 'MaxiZoo Grand Est', handle: '@maxizoopaca', network: 'linkedin', region: 'Nord-Est', isNew: true },
  { id: 'p9', name: 'MaxiZoo Île-de-France', handle: '@maxizoopaca', network: 'linkedin', region: 'Île-de-France', isNew: true },
  { id: 'p10', name: 'My profile', handle: '@maxizoopaca', network: 'tiktok', region: 'Sud-Ouest', isNew: true },
];

export const sortOptions: { value: SortBy; label: string }[] = [
  { value: 'name', label: 'By profile name' },
  { value: 'brand', label: 'By client or brand' },
  { value: 'region', label: 'By region' },
];

const REGION_ORDER = ['Nord-Ouest', 'Sud-Ouest', 'Sud-Est', 'Nord-Est', 'Île-de-France'];

// Fake "AI" grouping — deterministic, depends on the chosen sorting option.
export function generateGroups(sortBy: SortBy): Group[] {
  if (sortBy === 'brand') {
    return [{ id: 'g-brand', name: 'MaxiZoo', profileIds: profiles.map((p) => p.id) }];
  }

  if (sortBy === 'name') {
    const sorted = [...profiles].sort((a, b) => a.name.localeCompare(b.name));
    const aToM = sorted.filter((p) => p.name[0].toLowerCase() <= 'm');
    const nToZ = sorted.filter((p) => p.name[0].toLowerCase() > 'm');
    return [
      { id: 'g-am', name: 'A–M', profileIds: aToM.map((p) => p.id) },
      { id: 'g-nz', name: 'N–Z', profileIds: nToZ.map((p) => p.id) },
    ].filter((g) => g.profileIds.length > 0);
  }

  // region
  const byRegion = new Map<string, string[]>();
  for (const p of profiles) {
    if (!byRegion.has(p.region)) {
      byRegion.set(p.region, []);
    }
    byRegion.get(p.region)?.push(p.id);
  }
  return REGION_ORDER.filter((r) => byRegion.has(r)).map((r) => ({
    id: `g-${r}`,
    name: r,
    profileIds: byRegion.get(r) ?? [],
  }));
}

export function profileById(id: string): Profile | undefined {
  return profiles.find((p) => p.id === id);
}
