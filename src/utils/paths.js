export function assetPath(path) {
  if (!path) return import.meta.env.BASE_URL || '/';
  if (/^(?:https?:|data:|blob:)/i.test(path)) return path;
  const base = import.meta.env.BASE_URL || '/';
  return `${base}${path.replace(/^\//, '')}`;
}
