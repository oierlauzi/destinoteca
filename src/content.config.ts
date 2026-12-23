import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import {
  COUNTRY_PATTERN,
  CREDIT_ROLES,
  FEATURES,
  GITHUB_USER_PATTERN,
  ID_PATTERN,
  LOCATION_STATUSES,
  KINDS,
  LICENSES,
  MANUFACTURER_ROLES,
  OPERATOR_ROLES,
  SITE_TYPES,
  STAGES,
  STATUSES,
  TRANSPORT_MODES,
} from './lib/catalog/vocab';
import { REPLICA_IDS } from './lib/replicas/ids';

/*
 * The catalog. One folder per entry, named after its id, holding `index.md`
 * (frontmatter = facts, body = the article in Spanish) and, for models, its
 * photos. Only files called index.md are entries, so a future `en.md` beside it will not
 * turn into a second entry.
 *
 * Schemas check shape only. What needs the whole catalog (dangling
 * references, id collisions, what an `article` must have) is checked in
 * src/site/catalog.ts, which every page goes through.
 */

const entries = (folder: string) => glob({ base: `./src/content/${folder}`, pattern: '*/index.md' });

const id = z.string().regex(ID_PATTERN, { error: 'lower-case words joined by hyphens' });
const country = z.string().regex(COUNTRY_PATTERN, { error: 'lower-case ISO 3166-1 alpha-2 code' });
const year = z.number().int().min(1800).max(2100);
/** Replica settings by URL key, as in an embed URL. */
const settings = z.record(z.string(), z.union([z.string(), z.number(), z.boolean()]));
/** A date as precise as is known: YYYY, YYYY-MM or YYYY-MM-DD. Quoted in YAML. */
const partialDate = z.preprocess(
  // The editing panel writes a full date without quotes, which YAML reads as a moment in time.
  (value) => (value instanceof Date ? value.toISOString().slice(0, 10) : value),
  z.string().regex(/^\d{4}(-\d{2}(-\d{2})?)?$/, { error: 'YYYY, YYYY-MM or YYYY-MM-DD, in quotes' }),
);

/** Bibliography: what an entry's facts come from. */
const references = z
  .array(
    z.object({
      title: z.string(),
      author: z.string().optional(),
      publication: z.string().optional(),
      date: partialDate.optional(),
      url: z.url().optional(),
      note: z.string().optional(),
    }),
  )
  .default([]);

/**
 * Who helped with an entry and how, each person once. Whoever brought one of
 * its photographs is credited through the photo's `contributor` instead.
 */
const credits = z
  .array(
    z.object({
      person: reference('people'),
      for: z.array(z.enum(CREDIT_ROLES)).min(1),
      /** What they did, when the roles do not say enough. */
      note: z.string().optional(),
    }),
  )
  .default([]);

const models = defineCollection({
  loader: entries('models'),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      /** Other names it goes by, for search. */
      alsoKnownAs: z.array(z.string()).default([]),
      summary: z.string().max(300),
      kind: z.enum(KINDS),
      /** An installation takes these from its elements as well; anything else needs at least one of each. */
      technologies: z.array(reference('technologies')).default([]),
      transportModes: z.array(z.enum(TRANSPORT_MODES)).default([]),
      features: z.array(z.enum(FEATURES)).default([]),
      manufacturers: z.array(z.object({ ref: reference('manufacturers'), role: z.enum(MANUFACTURER_ROLES) })).default([]),
      manufacturerUnknown: z.boolean().default(false),
      operators: z
        .array(
          z.object({
            ref: reference('operators'),
            role: z.enum(OPERATOR_ROLES).default('operator'),
            from: year.optional(),
            to: year.optional(),
          }),
        )
        .default([]),
      /** The families it belongs to; one can be in several (all of a network, and those of one station). */
      families: z.array(reference('families')).default([]),
      /** Countries of use. Where it was made is the manufacturer's business. */
      countries: z.array(country).default([]),
      years: z.object({ from: year.optional(), to: year.optional(), circa: z.boolean().optional() }).optional(),
      status: z.enum(STATUSES).default('unknown'),
      /** The parts an assembly is made of, when they have names of their own. */
      components: z
        .array(
          z.object({
            name: z.string(),
            designation: z.string().optional(),
            description: z.string().optional(),
            manufacturer: reference('manufacturers').optional(),
          }),
        )
        .default([]),
      /** Where units stood. Exactly one of site, placeName or fleet. */
      locations: z
        .array(
          z
            .object({
              site: reference('sites').optional(),
              placeName: z.string().optional(),
              fleet: z.string().optional(),
              line: z.string().optional(),
              from: year.optional(),
              to: year.optional(),
              status: z.enum(LOCATION_STATUSES).default('unknown'),
              note: z.string().optional(),
            })
            .refine((i) => [i.site, i.placeName, i.fleet].filter((v) => v !== undefined).length === 1, {
              error: 'give exactly one of site, placeName or fleet',
            }),
        )
        .default([]),
      /** Differences that do not need a replica of their own: mounting, lettering, colour. */
      variants: z
        .array(
          z.object({
            id,
            name: z.string(),
            description: z.string().optional(),
            /** Replica settings that show this variant, by URL key. */
            replicaPreset: z.record(z.string(), z.union([z.string(), z.number(), z.boolean()])).optional(),
          }),
        )
        .default([]),
      photos: z
        .array(
          z.object({
            id,
            src: image(),
            alt: z.string().min(10),
            caption: z.string().optional(),
            date: partialDate.optional(),
            place: z.string().optional(),
            author: z.string().optional(),
            /** True for a photograph taken by whoever contributes it. */
            ownWork: z.boolean().default(false),
            sourceUrl: z.url().optional(),
            /** Where it comes from when there is no URL: a magazine, an archive. */
            source: z.string().optional(),
            license: z.enum(LICENSES),
            permission: z.string().optional(),
            /** The person who brought it to the archive, whether or not they took it; credited on the entry. */
            contributor: reference('people').optional(),
            /**
             * Where a card's 16:9 crop of it is centred, as CSS object-position
             * ("50% 30%": across, then down), so that the sign fills the card.
             */
            focus: z
              .string()
              .regex(/^(100|\d{1,2})% (100|\d{1,2})%$/, { error: 'two percentages, "across% down%"' })
              .optional(),
          }),
        )
        .default([]),
      /** Id of the photo used on cards. Defaults to the first. */
      cover: id.optional(),
      /** Bibliography. */
      references,
      /** The people who helped document it. */
      credits,
      replica: z
        .object({
          id: z.enum(REPLICA_IDS),
          /** Initial settings, by URL key, as in an embed URL. */
          params: z.record(z.string(), z.union([z.string(), z.number(), z.boolean()])).optional(),
          /**
           * What the replica shows in the still image used on catalog cards:
           * a hand-typed frame and appearance, by URL key, as in an embed URL.
           */
          poster: z.record(z.string(), z.union([z.string(), z.number(), z.boolean()])).optional(),
        })
        .optional(),
      /**
       * For `kind: installation`: entries of the archive hung together as they
       * were at the place of its one location, with the printed panels
       * that went with them. Measured in centimetres from the top left.
       */
      installation: z
        .object({
          size: z.object({ width: z.number().positive(), height: z.number().positive() }),
          /** The wall behind, when it shows between the elements. */
          background: z.string().optional(),
          /**
           * Beams, arms, posts and hangers the elements hang from: tubes of
           * `width`, each along its centre line through `points`, in steel
           * unless `color` says otherwise. Drawn behind the elements.
           */
          structure: z
            .array(
              z.object({
                width: z.number().positive(),
                points: z.array(z.tuple([z.number(), z.number()])).min(2),
                color: z.string().optional(),
              }),
            )
            .optional(),
          /** Whether the displays' lamps glow, all of them alike. */
          light: z.boolean().optional(),
          elements: z
            .array(
              z
                .object({
                  id,
                  /** An entry of the archive with a replica. */
                  model: reference('models').optional(),
                  variant: id.optional(),
                  /** Replica settings, by URL key, over the entry's and its variant's. */
                  params: settings.optional(),
                  /** An entry's height follows from its replica; a panel gives its own. */
                  at: z.object({ x: z.number(), y: z.number(), width: z.number().positive(), height: z.number().positive().optional() }),
                  /** Boards of one series carry on from one another, in the order listed. */
                  serie: z.string().optional(),
                  platforms: z.array(z.string()).optional(),
                  /** A printed plate that belongs to the installation rather than to any entry. */
                  panel: z
                    .object({
                      fill: z.string(),
                      edge: z.string().optional(),
                      valign: z.enum(['top', 'middle', 'bottom']).optional(),
                      lines: z.array(
                        z.object({
                          text: z.string(),
                          /** Height of the capitals, in cm. */
                          size: z.number().positive(),
                          weight: z.number().optional(),
                          color: z.string().optional(),
                          align: z.enum(['left', 'center', 'right']).optional(),
                          spacing: z.number().optional(),
                          /** Letters of satin aluminium standing off the wall, rather than printed in `color`. */
                          finish: z.enum(['aluminium']).optional(),
                          /** Spread the letters out to fill the plate's width. */
                          stretch: z.boolean().optional(),
                        }),
                      ),
                      logo: z
                        .object({ kind: z.enum(['adif', 'cercanias']), height: z.number().positive(), color: z.string().optional(), symbolColor: z.string().optional() })
                        .optional(),
                    })
                    .optional(),
                })
                .refine((e) => e.model === undefined || e.panel === undefined, { error: 'give a model or a panel, not both' })
                // An element of an entry the archive shows is an entry or a panel; one that is neither is a unit it cannot
                // name, which only an unpublished entry may hold (checked in src/site/catalog.ts).
                .refine((e) => e.model !== undefined || e.at.height !== undefined, { error: 'only an entry takes its height from its replica: give at.height' }),
            )
            .min(1),
        })
        .optional(),
      /** Former ids of this entry. Each leaves a redirect behind. */
      aliases: z.array(id).default([]),
      /**
       * `false` keeps the entry's folder, photographs and article on file but
       * takes it off the site altogether: no page, no card, no listing, and
       * nothing of it on another entry's page. For equipment the archive is
       * not ready to show. Its address keeps a redirect through
       * src/site/withdrawn.ts, which every unpublished id must name.
       */
      published: z.boolean().default(true),
      stage: z.enum(STAGES).default('stub'),
    }),
});

const families = defineCollection({
  loader: entries('families'),
  schema: z.object({
    name: z.string(),
    summary: z.string().max(300),
    manufacturers: z.array(reference('manufacturers')).default([]),
    /** The member that pictures the family on cards: one of its own models. */
    cover: reference('models').optional(),
    /** Sources for what the family's article says of all its members. */
    references,
    /** The people who helped write what the family's article says. */
    credits,
    aliases: z.array(id).default([]),
  }),
});

const manufacturers = defineCollection({
  loader: entries('manufacturers'),
  schema: z.object({
    name: z.string(),
    alsoKnownAs: z.array(z.string()).default([]),
    summary: z.string().max(300),
    /** Where the company is, or was, based. */
    country: country.optional(),
    city: z.string().optional(),
    /** What became of it, in words; it may not be in the catalog. */
    successor: z.string().optional(),
    website: z.url().optional(),
    aliases: z.array(id).default([]),
  }),
});

const operators = defineCollection({
  loader: entries('operators'),
  schema: z.object({
    name: z.string(),
    alsoKnownAs: z.array(z.string()).default([]),
    summary: z.string().max(300),
    /** The company a brand or network belongs to. */
    parent: reference('operators').optional(),
    country: country.optional(),
    transportModes: z.array(z.enum(TRANSPORT_MODES)).default([]),
    website: z.url().optional(),
    aliases: z.array(id).default([]),
  }),
});

const technologies = defineCollection({
  loader: entries('technologies'),
  schema: z.object({
    name: z.string(),
    alsoKnownAs: z.array(z.string()).default([]),
    summary: z.string().max(300),
    /** The broader technology this one is a kind of, such as a maker's line of liquid-crystal glass. */
    kindOf: reference('technologies').optional(),
    aliases: z.array(id).default([]),
  }),
});

/** Places where equipment stood. Data only; ids are `<country>/<name>`. */
const sites = defineCollection({
  loader: glob({ base: './src/content/sites', pattern: '**/*.yaml' }),
  schema: z.object({
    name: z.string(),
    alsoKnownAs: z.array(z.string()).default([]),
    type: z.enum(SITE_TYPES).default('station'),
    country,
    /** ISO 3166-2, e.g. ES-MD. */
    region: z.string().optional(),
    town: z.string().optional(),
    lat: z.number().min(-90).max(90).optional(),
    lon: z.number().min(-180).max(180).optional(),
    /** By scheme: adif, uic, iata... */
    codes: z.record(z.string(), z.string()).default({}),
  }),
});

/**
 * The people who have helped the archive: photographs, facts, sources,
 * corrections, replicas. Data only, one file `<id>.yaml` each, holding only
 * what they agreed to show: the name they want to be credited by and the
 * links they gave. Their contributions are read from the entries that credit
 * them; `contributions` is for what no entry records.
 */
const people = defineCollection({
  loader: glob({ base: './src/content/people', pattern: '*.yaml' }),
  schema: z.object({
    /** The name or alias they want to appear under. */
    name: z.string(),
    /** Their GitHub user name, if they contributed there. */
    github: z.string().regex(GITHUB_USER_PATTERN, { error: 'a GitHub user name, without the @' }).optional(),
    /** Pages of their own they want linked: a website, a profile. */
    links: z.array(z.url()).default([]),
    /** Help that no entry records, such as a photograph in «Por documentar» or a change to the site's code. */
    contributions: z
      .array(
        z.object({
          /** What they did, in a sentence. */
          text: z.string(),
          /** Where it is: a path of the site without the leading slash (`pendientes/#…`), or a full URL. */
          href: z.string().optional(),
        }),
      )
      .default([]),
  }),
});

export const collections = { models, families, manufacturers, operators, technologies, sites, people };
