/* Case-insensitive entry points for the two navigation sites.
 * Only the first path component is normalized. The rest of the URL is preserved.
 * Unrelated 404s and canonical URLs are never redirected.
 */
(function () {
  'use strict';
  const names = Object.freeze({webnav: 'WebNav', vidnav: 'VidNav'});
  function redirectTarget(pathname, search = '', hash = '') {
    const match = /^\/([^/]+)(\/.*)?$/.exec(pathname);
    if (!match) return null;
    const key = match[1].toLowerCase();
    if (!Object.prototype.hasOwnProperty.call(names, key)) return null;
    const canonical = names[key];
    if (match[1] === canonical) return null;
    return '/' + canonical + (match[2] || '/') + search + hash;
  }
  if (typeof module === 'object' && module.exports) module.exports = redirectTarget;
  if (typeof window !== 'undefined') {
    const target = redirectTarget(window.location.pathname, window.location.search, window.location.hash);
    if (target) window.location.replace(target);
  }
})();
