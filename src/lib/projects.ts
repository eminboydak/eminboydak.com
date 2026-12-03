import { getCollection } from 'astro:content';
import type { CollectionEntry } from 'astro:content';
import type { Locale } from '../i18n';

export type Project = CollectionEntry<'projectsTr'> | CollectionEntry<'projectsEn'>;

function names(locale: Locale) {
  return locale === 'tr' ? ('projectsTr' as const) : ('projectsEn' as const);
}

export async function getProjects(locale: Locale): Promise<Project[]> {
  const all = await getCollection(names(locale));
  return all.sort((a, b) => a.data.order - b.data.order);
}
