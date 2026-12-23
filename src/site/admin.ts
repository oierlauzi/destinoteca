import {
  CREDIT_ROLES,
  FEATURES,
  ID_PATTERN,
  KINDS,
  LICENSES,
  LOCATION_STATUSES,
  MANUFACTURER_ROLES,
  OPERATOR_ROLES,
  STAGES,
  STATUSES,
  TRANSPORT_MODES,
} from '@/lib/catalog/vocab';
import { t } from '@/i18n';
import { href, REPO_URL } from './url';

/*
 * The editing panel at /admin/ (public/admin/index.html): Sveltia CMS, an editor that runs whole in the
 * browser and saves by committing to this repository. This is its
 * configuration, built from the catalog's own vocabularies so that the forms
 * cannot drift from what src/content.config.ts accepts.
 *
 * What a form has no field for (`replica`, `published`, a variant's
 * `replicaPreset`…) is written back as it was. Comments are not: an entry's
 * YAML loses them when saved here, which is one reason why installations,
 * whose drawings are commented, are left out of the panel.
 */

type Field = { name: string; label: string; [option: string]: unknown };

const optional = { required: false };
const DATE = ['^\\d{4}(-\\d{2}(-\\d{2})?)?$', 'AAAA, AAAA-MM o AAAA-MM-DD'];
const ID = [ID_PATTERN.source, 'Minúsculas y números, con guiones entre palabras'];
const WEB = ['^https?://\\S+$', 'Una dirección completa, con https://'];

/** The values of a vocabulary under the names the site gives them. */
const options = (vocabulary: readonly string[], key: string) =>
  vocabulary.map((value) => ({ value, label: t(`catalog.${key}.${value}`) }));

const year = (name: string, label: string): Field => ({
  name, label, widget: 'number', value_type: 'int', min: 1800, max: 2100, ...optional,
});

const relation = (name: string, label: string, collection: string, extra: object = {}): Field => ({
  name, label, widget: 'relation', collection, value_field: '{{slug}}', display_fields: ['name'], search_fields: ['name'], ...extra,
});

const text: Field[] = [
  { name: 'name', label: 'Nombre' },
  { name: 'alsoKnownAs', label: 'Otros nombres', widget: 'list', ...optional },
  { name: 'summary', label: 'Resumen', widget: 'text', maxlength: 300, hint: 'Una o dos frases, 300 caracteres como mucho.' },
  { name: 'body', label: 'Artículo', widget: 'richtext', hint: 'Los enlaces a otras páginas del archivo son relativos: ../../fabricantes/telenorma/' },
];

const photos: Field[] = [
  {
    name: 'photos',
    label: 'Fotografías',
    label_singular: 'fotografía',
    widget: 'list',
    ...optional,
    collapsed: true,
    summary: '{{id}}',
    thumbnail: 'src',
    fields: [
      { name: 'id', label: 'Identificador', pattern: ID, hint: 'Corto y único en la ficha: mostoles-1997' },
      { name: 'src', label: 'Imagen', widget: 'image', choose_url: false, hint: 'Al subirla se reduce a 2400 px y pierde los metadatos.' },
      { name: 'alt', label: 'Texto alternativo', widget: 'text', minlength: 10, hint: 'Qué es la imagen, para quien no puede verla.' },
      { name: 'caption', label: 'Pie', ...optional },
      { name: 'date', label: 'Fecha', pattern: DATE, hint: 'AAAA, AAAA-MM o AAAA-MM-DD', ...optional },
      { name: 'place', label: 'Lugar', ...optional },
      { name: 'author', label: 'Autor', hint: 'Obligatorio salvo en CC0 y dominio público.', ...optional },
      { name: 'ownWork', label: 'La ha hecho quien la aporta', widget: 'boolean', ...optional },
      { name: 'sourceUrl', label: 'Dirección de origen', pattern: WEB, ...optional },
      { name: 'source', label: 'Origen, si no tiene dirección', hint: 'Una revista, un archivo.', ...optional },
      { name: 'license', label: 'Licencia', widget: 'select', options: options(LICENSES, 'license') },
      { name: 'permission', label: 'Permiso', ...optional },
      relation('contributor', 'Quién la ha enviado', 'people', optional),
      {
        name: 'focus', label: 'Encuadre en la tarjeta', ...optional,
        pattern: ['^(100|\\d{1,2})% (100|\\d{1,2})%$', 'Dos porcentajes: 50% 30%'],
        hint: 'Centro del recorte, en horizontal y en vertical: 50% 30%',
      },
    ],
  },
  { name: 'cover', label: 'Portada', pattern: ID, hint: 'Identificador de la fotografía de las tarjetas. Si se deja vacío, la primera.', ...optional },
];

const facts: Field[] = [
  // An installation is not edited here, so it is not on offer either.
  { name: 'kind', label: t('catalog.model.kind'), widget: 'select', options: options(KINDS.filter((kind) => kind !== 'installation'), 'kind') },
  relation('technologies', t('catalog.model.technologies'), 'technologies', { multiple: true }),
  { name: 'transportModes', label: t('catalog.model.modes'), widget: 'select', multiple: true, options: options(TRANSPORT_MODES, 'mode') },
  { name: 'features', label: t('catalog.model.features'), widget: 'select', multiple: true, options: options(FEATURES, 'feature'), ...optional },
  {
    name: 'manufacturers', label: 'Fabricantes', label_singular: 'fabricante', widget: 'list', ...optional, collapsed: true, summary: '{{ref}}',
    fields: [
      relation('ref', 'Empresa', 'manufacturers'),
      { name: 'role', label: 'Papel', widget: 'select', options: options(MANUFACTURER_ROLES, 'role') },
    ],
  },
  { name: 'manufacturerUnknown', label: 'Fabricante desconocido', widget: 'boolean', ...optional },
  {
    name: 'operators', label: 'Operadores', label_singular: 'operador', widget: 'list', ...optional, collapsed: true, summary: '{{ref}}',
    fields: [
      relation('ref', 'Operador', 'operators'),
      { name: 'role', label: 'Papel', widget: 'select', options: options(OPERATOR_ROLES, 'operatorRole'), default: 'operator' },
      year('from', 'Desde'),
      year('to', 'Hasta'),
    ],
  },
  relation('families', t('catalog.model.families'), 'families', { multiple: true, ...optional }),
  {
    name: 'countries', label: 'Países', label_singular: 'país', widget: 'list', hint: 'Código de dos letras: es, fr, pt',
    field: { name: 'country', label: 'País', pattern: ['^[a-z]{2}$', 'Dos letras minúsculas'] },
  },
  {
    name: 'years', label: t('catalog.model.years'), widget: 'object', ...optional,
    fields: [year('from', 'Desde'), year('to', 'Hasta'), { name: 'circa', label: 'Aproximado', widget: 'boolean', ...optional }],
  },
  { name: 'status', label: t('catalog.model.status'), widget: 'select', options: options(STATUSES, 'status'), default: 'unknown' },
  { name: 'stage', label: 'Fase', widget: 'select', options: [{ value: STAGES[0], label: t('catalog.stage.stub') }, { value: STAGES[1], label: 'Artículo' }], default: 'stub', hint: 'Un artículo necesita fabricante, operador, una fuente y una fotografía.' },
];

const places: Field[] = [
  {
    name: 'locations', label: t('catalog.model.locations'), label_singular: 'ubicación', widget: 'list', ...optional, collapsed: true,
    summary: '{{site}}{{placeName}}{{fleet}}',
    hint: 'En cada una, solo uno de estos tres: estación, otro lugar o serie de trenes.',
    fields: [
      // A site's id is its path: es/embajadores.
      relation('site', 'Estación', 'sites', { value_field: '{{country}}/{{slug}}', ...optional }),
      { name: 'placeName', label: 'Otro lugar', ...optional },
      { name: 'fleet', label: 'Serie de trenes', ...optional },
      { name: 'line', label: 'Línea', ...optional },
      year('from', 'Desde'),
      year('to', 'Hasta'),
      { name: 'status', label: t('catalog.model.status'), widget: 'select', options: options(LOCATION_STATUSES, 'status'), ...optional },
      { name: 'note', label: 'Nota', widget: 'text', ...optional },
    ],
  },
  {
    name: 'variants', label: t('catalog.model.variants'), label_singular: 'variante', widget: 'list', ...optional, collapsed: true, summary: '{{name}}',
    fields: [
      { name: 'id', label: 'Identificador', pattern: ID },
      { name: 'name', label: 'Nombre' },
      { name: 'description', label: 'Descripción', widget: 'text', ...optional },
    ],
  },
];

const sources: Field[] = [
  {
    name: 'references', label: t('catalog.model.references'), label_singular: 'fuente', widget: 'list', ...optional, collapsed: true, summary: '{{title}}',
    fields: [
      { name: 'title', label: 'Título' },
      { name: 'author', label: 'Autor', ...optional },
      { name: 'publication', label: 'Publicación', ...optional },
      { name: 'date', label: 'Fecha', pattern: DATE, hint: 'AAAA, AAAA-MM o AAAA-MM-DD', ...optional },
      { name: 'url', label: 'Dirección', pattern: WEB, ...optional },
      { name: 'note', label: 'Nota', widget: 'text', ...optional },
    ],
  },
  {
    name: 'credits', label: t('catalog.credits.title'), label_singular: 'colaborador', widget: 'list', ...optional, collapsed: true, summary: '{{person}}',
    hint: 'Quien envió una fotografía ya figura por ella.',
    fields: [
      relation('person', 'Persona', 'people'),
      { name: 'for', label: 'Por', widget: 'select', multiple: true, options: options(CREDIT_ROLES, 'credit') },
      { name: 'note', label: 'Nota', ...optional },
    ],
  },
];

/** A collection the entries point to: offered in their lists, not edited here yet. */
const target = (name: string, label: string, extra: object = {}) => ({
  name,
  label,
  folder: `src/content/${name}`,
  path: '{{slug}}/index',
  identifier_field: 'name',
  hide: true,
  readonly: true,
  fields: [{ name: 'name', label: 'Nombre' }],
  ...extra,
});

/** @param branch The branch that saving commits to. */
export function adminConfig(branch: string, site: string) {
  return {
    backend: {
      name: 'github',
      repo: REPO_URL.replace('https://github.com/', ''),
      branch,
      commit_messages: {
        create: 'Add {{slug}}',
        update: 'Update {{slug}}',
        delete: 'Delete {{slug}}',
        uploadMedia: 'Add {{path}}',
        deleteMedia: 'Delete {{path}}',
      },
    },
    app_title: `${t('site.name')} · Edición`,
    site_url: site,
    slug: { encoding: 'ascii', clean_accents: true },
    media_folder: 'public/documentos',
    public_folder: '/documentos',
    media_libraries: {
      all: {
        slugify_filename: true,
        transformations: { raster_image: { format: 'webp', quality: 85, width: 2400, height: 2400 } },
      },
      // An archive shows only photographs of the real thing: no stock pictures, no generated ones.
      stock_assets: { providers: [] },
      image_creation: false,
    },
    output: { omit_empty_optional_fields: true },
    collections: [
      {
        name: 'models',
        label: 'Fichas',
        label_singular: 'ficha',
        folder: 'src/content/models',
        path: '{{slug}}/index',
        media_folder: '',
        public_folder: '.',
        identifier_field: 'name',
        // Ids are permanent, and deleting an entry needs a line in withdrawn.ts.
        slug: { template: '{{name}}', editable: ['create'], pattern: ID, hint: 'La dirección de la ficha, que ya no cambiará: fabricante-modelo' },
        delete: false,
        filter: { field: 'kind', value: KINDS.filter((kind) => kind !== 'installation') },
        summary: '{{name}}',
        // The panel joins it to the domain alone, so the base path has to be in it.
        preview_path: href('catalogo/{{slug}}/').slice(1),
        // In the order the files are written in, which is also the order they are saved in.
        field_groups: [
          { name: 'texto', label: 'Texto', fields: text },
          { name: 'datos', label: 'Datos', fields: facts },
          { name: 'ubicaciones', label: 'Ubicaciones y variantes', fields: places },
          { name: 'fotografias', label: 'Fotografías', fields: photos },
          { name: 'fuentes', label: 'Fuentes y colaboradores', fields: sources },
        ],
      },
      target('families', 'Familias'),
      target('manufacturers', 'Fabricantes'),
      target('operators', 'Operadores'),
      target('technologies', 'Tecnologías'),
      target('sites', 'Estaciones', { extension: 'yaml', path: '{{country}}/{{slug}}', fields: [{ name: 'name', label: 'Nombre' }, { name: 'country', label: 'País' }] }),
      target('people', 'Personas', { extension: 'yaml', path: '{{slug}}' }),
    ],
  };
}
