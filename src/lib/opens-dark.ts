/** Product pages, the owner's inbox and drafts open on a light screen; every
 *  other page opens on a dark one, which the glass header has to know before
 *  its first paint. */
export function opensDark(pathname: string) {
  return !/^\/(products\/.|admin|preview)/.test(pathname);
}
