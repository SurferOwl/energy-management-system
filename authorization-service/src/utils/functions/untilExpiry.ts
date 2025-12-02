export function msUntilExpiry(unixSeconds: number) {
  return unixSeconds * 1000 - Date.now();
}