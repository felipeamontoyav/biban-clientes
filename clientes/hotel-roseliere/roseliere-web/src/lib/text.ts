// Evita una palabra sola en la última línea: une las dos últimas palabras con un espacio no separable.
export const noWidow = (t: string) => t.replace(/\s+(\S+)\s*$/, '\u00A0$1');
