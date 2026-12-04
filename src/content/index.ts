import { en } from './en.ts';
import { kk } from './kk.ts';
import { ru } from './ru.ts';
import type { Locale, LocaleCopy } from './model.ts';

export { contacts, locales, projects, stackGroups } from './model.ts';
export type { Locale, LocaleCopy, ProjectSlug, StackGroup } from './model.ts';

export const content = { en, ru, kk } satisfies Record<Locale, LocaleCopy>;
