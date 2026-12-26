/**
 * Looked up on use and not when the package is imported: the element may not exist yet
 * by then, and there is no document at all on a server.
 */
const getPortalRoot = (): HTMLElement | null =>
  typeof document === "undefined" ? null : document.getElementById("portal-root");

export default getPortalRoot;
