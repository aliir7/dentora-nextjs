/** Called in client-only WebGL components after the global stylesheet has loaded. */
export function sceneColor(role: string) {
  return getComputedStyle(document.documentElement).getPropertyValue('--color-' + role).trim();
}
