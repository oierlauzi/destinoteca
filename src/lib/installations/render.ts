import { h, toString, type VNode } from '../hardware';
import { panelNodes } from './panel';
import type { Bar, Box, ResolvedInstallation } from './types';

const round = (n: number): string => String(Math.round(n * 100) / 100);

/**
 * One member's standalone SVG document, nested in the installation at `box`.
 * Its ids are prefixed so that several boards drawn with the same ids
 * (patterns, clip paths) do not take each other's.
 */
export function nestSvg(svg: string, prefix: string, box: Box): string {
  let inner = svg.slice(svg.indexOf('<svg'));
  inner = inner
    .replace(/\sid="([^"]+)"/g, ` id="${prefix}-$1"`)
    .replace(/url\(#([^)]+)\)/g, `url(#${prefix}-$1)`)
    .replace(/href="#([^"]+)"/g, `href="#${prefix}-$1"`);
  // The member's own size gives way to its place on the wall.
  return inner.replace(/^<svg([^>]*?)>/, (_, attrs: string) => {
    const kept = attrs.replace(/\s(width|height|x|y|xmlns(:\w+)?)="[^"]*"/g, '');
    return `<svg${kept} x="${round(box.x)}" y="${round(box.y)}" width="${round(box.width)}" height="${round(box.height)}">`;
  });
}

/** Painted steel, with a darker edge along each side of a tube. */
const STEEL = '#8f9492';
const STEEL_EDGE = '#5d6261';
/** How wide each edge of a tube is, in the installation's centimetres, whatever the tube's width. */
const EDGE = 0.5;

/** A tube along its centre line: square ends, mitred corners. */
function barNodes(bar: Bar): VNode[] {
  const points = bar.points.map(([x, y]) => `${round(x)},${round(y)}`).join(' ');
  const line = { points, fill: 'none', 'stroke-linejoin': 'miter', 'stroke-miterlimit': 4, 'stroke-linecap': 'butt' };
  return [
    h('polyline', { ...line, stroke: STEEL_EDGE, 'stroke-width': round(bar.width) }),
    h('polyline', { ...line, stroke: bar.color ?? STEEL, 'stroke-width': round(Math.max(bar.width - 2 * EDGE, bar.width / 2)) }),
  ];
}

/** The wall, what hangs from it and its printed panels, without the displays. */
export function wallNodes(installation: ResolvedInstallation): VNode[] {
  return [
    ...(installation.background ? [h('rect', { x: 0, y: 0, width: installation.width, height: installation.height, fill: installation.background })] : []),
    ...(installation.structure ?? []).flatMap(barNodes),
    ...installation.members.flatMap((member) => (member.kind === 'panel' ? panelNodes(member) : [])),
  ];
}

/**
 * The whole installation as one standalone SVG file: the wall, its panels and
 * each display as drawn by its own replica (`drawn`, by member id).
 */
export function composeSvg(installation: ResolvedInstallation, drawn: Map<string, string>, title: string): string {
  const { width, height } = installation;
  const wall = wallNodes(installation).map((node) => toString(node)).join('');
  const displays = installation.members
    .filter((member) => member.kind === 'replica' && drawn.has(member.id))
    .map((member, i) => nestSvg(drawn.get(member.id)!, `m${i}`, member))
    .join('');
  const pixels = 1600;
  const head = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${pixels}" height="${round((pixels * height) / width)}" role="img">`;
  return `<?xml version="1.0" encoding="UTF-8"?>\n<!-- destinoteca · ${title.replace(/--/g, '-')} · https://oierlauzi.github.io/destinoteca/ -->\n${head}${toString(h('title', {}, [title]))}${wall}${displays}</svg>\n`;
}
