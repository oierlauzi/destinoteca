import { CREDIT_ROLES, type CreditRole } from './vocab';

/*
 * Who helped with an entry, and how. An entry lists its helpers in `credits`;
 * whoever brought one of its photographs to the archive (a photo's
 * `contributor`) is credited for photographs without being listed again.
 */

/** A line of an entry's `credits`, with the person by id. */
export interface CreditInput {
  person: string;
  for: readonly CreditRole[];
  note?: string;
}

/** One person's part in one entry: every role, in the vocabulary's order. */
export interface Credit {
  person: string;
  roles: CreditRole[];
  note?: string;
}

const byRole = (a: CreditRole, b: CreditRole) => CREDIT_ROLES.indexOf(a) - CREDIT_ROLES.indexOf(b);

/**
 * An entry's credits: those it lists, in its order, then the contributors of
 * its photographs that it does not list, in the order of the photographs.
 */
export function mergeCredits(listed: readonly CreditInput[], photoContributors: readonly (string | undefined)[]): Credit[] {
  const credits = new Map<string, Credit>();
  const add = (person: string, roles: readonly CreditRole[], note?: string) => {
    const credit = credits.get(person) ?? { person, roles: [] };
    credit.roles = [...new Set([...credit.roles, ...roles])].sort(byRole);
    if (note) credit.note = credit.note ? `${credit.note} ${note}` : note;
    credits.set(person, credit);
  };
  for (const line of listed) add(line.person, line.for, line.note);
  for (const person of photoContributors) if (person) add(person, ['photos']);
  return [...credits.values()];
}

/** What is wrong with an entry's `credits`, in words a contributor can act on. */
export function creditProblems(listed: readonly CreditInput[]): string[] {
  const problems: string[] = [];
  const seen = new Set<string>();
  for (const line of listed) {
    if (seen.has(line.person)) problems.push(`credits "${line.person}" twice: give them one line with every role`);
    seen.add(line.person);
    if (line.for.length === 0) problems.push(`credits "${line.person}" for nothing: say what they did in \`for\``);
  }
  return problems;
}
