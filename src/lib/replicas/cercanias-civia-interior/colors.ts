/** RGB samples from the line badges in Renfe's January 2025 Madrid map.
 * https://www.renfe.com/content/dam/renfe-viajeros/cercanias/mapas/pdf/Mapa_Madrid_Cercanias.pdf
 * These reproduce the map palette, not calibrated colours of a physical LCD.
 * The contributor's C-4a image establishes the separately coloured lower band.
 */
const palette: Record<string, string> = {
  '1': '#5bafe5', '2': '#269f44', '3': '#8c2093',
  '4': '#2c3696', '4A': '#2c3696', '4B': '#2c3696',
  '5': '#fbc513', '7': '#ee2235',
  '8': '#757878', '8A': '#757878', '8B': '#757878',
  '9': '#845131', '10': '#a6d71c',
};
export function lineColors(line: string): { background: string; foreground: string } {
  const key = /^C\s*-?\s*(\d{1,2}[AB]?)$/i.exec(line.trim())?.[1]?.toUpperCase() ?? '';
  return { background: palette[key] ?? '#df0026', foreground: key === '5' || key === '10' ? '#535357' : '#fff' };
}
